import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback } from "react";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";
import { Product } from "@/types";

interface Props {
  product: Product;
  width?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProductCard({ product, width }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addItem } = useCart();
  const scale = useSharedValue(1);
  const favorited = isFavorite(product.id);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = useCallback(() => {
    scale.value = withSpring(0.97, {}, () => {
      scale.value = withSpring(1);
    });
    router.push(`/product/${product.id}`);
  }, [product.id, router, scale]);

  const handleFavorite = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(product);
  }, [product, toggleFavorite]);

  const handleAddCart = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addItem(product);
  }, [product, addItem]);

  const cardWidth = width ?? 180;

  return (
    <AnimatedPressable
      style={[styles.container, animStyle, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={handlePress}
    >
      <View style={styles.imageContainer}>
        <Image
          source={getProductImage(product.images[0])}
          style={[styles.image, { borderRadius: colors.radius, width: cardWidth - 2, height: cardWidth - 2 }]}
          resizeMode="cover"
        />
        {product.isNew && (
          <View style={[styles.badge, { backgroundColor: colors.accent }]}>
            <Text style={[styles.badgeText, { color: colors.accentForeground }]}>NOVO</Text>
          </View>
        )}
        {product.originalPrice && (
          <View style={[styles.badge, { backgroundColor: colors.destructive, left: undefined, right: 8 }]}>
            <Text style={[styles.badgeText, { color: "#fff" }]}>
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </Text>
          </View>
        )}
        <Pressable style={[styles.heartBtn, { backgroundColor: colors.card }]} onPress={handleFavorite}>
          <Feather
            name="heart"
            size={16}
            color={favorited ? "#E74C3C" : colors.mutedForeground}
            style={favorited ? styles.heartFilled : undefined}
          />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.ratingRow}>
          <Feather name="star" size={11} color="#F39C12" />
          <Text style={[styles.rating, { color: colors.mutedForeground }]}>
            {product.rating.toFixed(1)} ({product.reviewCount})
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>
            €{product.price.toFixed(2)}
          </Text>
          {product.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
              €{product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <Pressable
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={handleAddCart}
        >
          <Feather name="shopping-bag" size={12} color={colors.primaryForeground} />
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}

export function getProductImage(key: string) {
  const map: Record<string, ReturnType<typeof require>> = {
    vestuario: require("@/assets/images/product_vestuario.png"),
    amigurumi: require("@/assets/images/product_amigurumi.png"),
    decoracao: require("@/assets/images/product_decoracao.png"),
  };
  return map[key] ?? map["decoracao"];
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 12,
  },
  imageContainer: { position: "relative" },
  image: {},
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700" as const,
    letterSpacing: 0.5,
  },
  heartBtn: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  heartFilled: {},
  info: { padding: 10 },
  name: {
    fontSize: 13,
    fontWeight: "600" as const,
    lineHeight: 18,
    marginBottom: 4,
  },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3, marginBottom: 4 },
  rating: { fontSize: 11 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 },
  price: { fontSize: 15, fontWeight: "700" as const },
  originalPrice: { fontSize: 12, textDecorationLine: "line-through" },
  addBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
});
