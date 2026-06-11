import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";
import { CartItem } from "@/types";
import { getProductImage } from "./ProductCard";

interface Props {
  item: CartItem;
}

export function CartItemRow({ item }: Props) {
  const colors = useColors();
  const { updateQuantity, removeItem } = useCart();

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    removeItem(item.product.id);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image
        source={getProductImage(item.product.images[0])}
        style={[styles.image, { borderRadius: colors.radius }]}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={2}>
          {item.product.name}
        </Text>
        {item.selectedColor && (
          <Text style={[styles.meta, { color: colors.mutedForeground }]}>
            Cor: {item.selectedColor}
          </Text>
        )}
        {item.selectedSize && (
          <Text style={[styles.meta, { color: colors.mutedForeground }]}>
            Tamanho: {item.selectedSize}
          </Text>
        )}
        <Text style={[styles.price, { color: colors.primary }]}>
          €{(item.product.price * item.quantity).toFixed(2)}
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable onPress={handleRemove} style={styles.removeBtn}>
          <Feather name="trash-2" size={16} color={colors.destructive} />
        </Pressable>
        <View style={[styles.qtyContainer, { borderColor: colors.border }]}>
          <Pressable
            onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
            style={styles.qtyBtn}
          >
            <Feather name="minus" size={14} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.qty, { color: colors.foreground }]}>{item.quantity}</Text>
          <Pressable
            onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
            style={styles.qtyBtn}
          >
            <Feather name="plus" size={14} color={colors.foreground} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    alignItems: "flex-start",
  },
  image: { width: 80, height: 80 },
  info: { flex: 1, gap: 3 },
  name: { fontSize: 13, fontWeight: "600" as const, lineHeight: 18 },
  meta: { fontSize: 12 },
  price: { fontSize: 15, fontWeight: "700" as const, marginTop: 4 },
  actions: { alignItems: "center", gap: 10 },
  removeBtn: { padding: 4 },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    overflow: "hidden",
  },
  qtyBtn: { padding: 6 },
  qty: { paddingHorizontal: 10, fontSize: 14, fontWeight: "600" as const },
});
