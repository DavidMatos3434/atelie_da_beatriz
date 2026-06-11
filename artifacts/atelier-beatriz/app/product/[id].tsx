import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { StarRating } from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";
import { MOCK_PRODUCTS, MOCK_REVIEWS } from "@/data/mockData";
import { getProductImage } from "@/components/ProductCard";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addItem, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  const reviews = MOCK_REVIEWS.filter((r) => r.productId === id);

  const [selectedColor, setSelectedColor] = useState(product?.availableColors[0] ?? "");
  const [selectedSize, setSelectedSize] = useState(product?.availableSizes?.[0] ?? "");
  const [customNote, setCustomNote] = useState("");
  const [showCustomize, setShowCustomize] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.foreground }]}>Produto não encontrado</Text>
      </View>
    );
  }

  const inCart = isInCart(product.id);
  const favorited = isFavorite(product.id);

  const handleAddToCart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addItem(product, { selectedColor, selectedSize, customNote });
    Alert.alert("Adicionado!", `${product.name} foi adicionado ao carrinho.`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + 100 }}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image
            source={getProductImage(product.images[0])}
            style={styles.image}
            resizeMode="cover"
          />
          {/* Back */}
          <Pressable
            style={[styles.backBtn, { backgroundColor: colors.card, top: topPad + 8 }]}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={20} color={colors.foreground} />
          </Pressable>
          {/* Favorite */}
          <Pressable
            style={[styles.favBtn, { backgroundColor: colors.card, top: topPad + 8 }]}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleFavorite(product); }}
          >
            <Feather name="heart" size={20} color={favorited ? "#E74C3C" : colors.foreground} />
          </Pressable>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Badges */}
          <View style={styles.badges}>
            {product.isNew && (
              <View style={[styles.tag, { backgroundColor: colors.accent }]}>
                <Text style={[styles.tagText, { color: "#fff" }]}>NOVO</Text>
              </View>
            )}
            {product.isBestSeller && (
              <View style={[styles.tag, { backgroundColor: colors.primary }]}>
                <Text style={[styles.tagText, { color: "#fff" }]}>MAIS VENDIDO</Text>
              </View>
            )}
          </View>

          <Text style={[styles.name, { color: colors.foreground }]}>{product.name}</Text>

          <View style={styles.ratingRow}>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={14} />
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.primary }]}>€{product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
                €{product.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>

          {/* Description */}
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Descrição</Text>
          <Text style={[styles.description, { color: colors.mutedForeground }]}>{product.description}</Text>

          {/* Info Row */}
          <View style={styles.infoRow}>
            {[
              { icon: "clock", label: `${product.productionDays} dias` },
              { icon: "package", label: product.inStock ? "Em stock" : "Esgotado" },
              { icon: "tool", label: "Handmade" },
            ].map((info) => (
              <View key={info.label} style={[styles.infoItem, { backgroundColor: colors.highlight }]}>
                <Feather name={info.icon as any} size={14} color={colors.accent} />
                <Text style={[styles.infoText, { color: colors.foreground }]}>{info.label}</Text>
              </View>
            ))}
          </View>

          {/* Materials */}
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Materiais</Text>
          <View style={styles.tagsRow}>
            {product.materials.map((m) => (
              <View key={m} style={[styles.materialTag, { backgroundColor: colors.muted }]}>
                <Text style={[styles.materialText, { color: colors.mutedForeground }]}>{m}</Text>
              </View>
            ))}
          </View>

          {/* Colors */}
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
            Cor: <Text style={{ color: colors.primary }}>{selectedColor}</Text>
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
            {product.availableColors.map((c) => (
              <Pressable
                key={c}
                style={[
                  styles.colorChip,
                  {
                    backgroundColor: selectedColor === c ? colors.primary : colors.card,
                    borderColor: selectedColor === c ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setSelectedColor(c)}
              >
                <Text style={[styles.colorChipText, { color: selectedColor === c ? colors.primaryForeground : colors.foreground }]}>
                  {c}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* Sizes */}
          {product.availableSizes && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
                Tamanho: <Text style={{ color: colors.primary }}>{selectedSize}</Text>
              </Text>
              <View style={styles.sizesRow}>
                {product.availableSizes.map((s) => (
                  <Pressable
                    key={s}
                    style={[
                      styles.sizeChip,
                      {
                        backgroundColor: selectedSize === s ? colors.primary : colors.card,
                        borderColor: selectedSize === s ? colors.primary : colors.border,
                      },
                    ]}
                    onPress={() => setSelectedSize(s)}
                  >
                    <Text style={[styles.sizeText, { color: selectedSize === s ? colors.primaryForeground : colors.foreground }]}>
                      {s}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}

          {/* Customization */}
          {product.customizable && (
            <View style={[styles.customizeBox, { borderColor: colors.border }]}>
              <Pressable
                style={styles.customizeHeader}
                onPress={() => setShowCustomize((v) => !v)}
              >
                <Feather name="edit-3" size={16} color={colors.accent} />
                <Text style={[styles.customizeTitle, { color: colors.accent }]}>
                  Personalizar
                </Text>
                <Feather name={showCustomize ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
              </Pressable>
              {showCustomize && (
                <TextInput
                  style={[styles.customizeInput, { backgroundColor: colors.muted, color: colors.foreground }]}
                  placeholder="Notas especiais (ex: nome, cor específica...)"
                  placeholderTextColor={colors.mutedForeground}
                  value={customNote}
                  onChangeText={setCustomNote}
                  multiline
                  numberOfLines={3}
                />
              )}
            </View>
          )}

          {/* Reviews */}
          {reviews.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
                Avaliações ({reviews.length})
              </Text>
              {reviews.map((r) => (
                <View key={r.id} style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={styles.reviewHeader}>
                    <Text style={[styles.reviewName, { color: colors.foreground }]}>{r.userName}</Text>
                    <StarRating rating={r.rating} size={12} />
                  </View>
                  <Text style={[styles.reviewComment, { color: colors.mutedForeground }]}>{r.comment}</Text>
                  <Text style={[styles.reviewDate, { color: colors.mutedForeground }]}>
                    {new Date(r.date).toLocaleDateString("pt-PT")}
                  </Text>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.cta, { backgroundColor: colors.background, paddingBottom: bottomPad + 12, borderTopColor: colors.border }]}>
        <Pressable
          style={[styles.cartBtn, { backgroundColor: inCart ? colors.success : colors.primary }]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Feather name={inCart ? "check" : "shopping-bag"} size={18} color="#fff" />
          <Text style={styles.cartBtnText}>
            {!product.inStock ? "Esgotado" : inCart ? "Adicionado" : "Adicionar ao Carrinho"}
          </Text>
        </Pressable>
      </View>
      <FloatingWhatsApp />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: { flex: 1, textAlign: "center", marginTop: 100, fontSize: 16 },
  imageContainer: { position: "relative" },
  image: { width: "100%", height: 360 },
  backBtn: {
    position: "absolute",
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  favBtn: {
    position: "absolute",
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: { padding: 20 },
  badges: { flexDirection: "row", gap: 8, marginBottom: 8 },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  tagText: { fontSize: 10, fontWeight: "700" as const, letterSpacing: 0.5 },
  name: { fontSize: 24, fontWeight: "700" as const, letterSpacing: -0.5, marginBottom: 8 },
  ratingRow: { marginBottom: 8 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  price: { fontSize: 26, fontWeight: "700" as const },
  originalPrice: { fontSize: 16, textDecorationLine: "line-through" },
  sectionLabel: { fontSize: 15, fontWeight: "700" as const, marginTop: 16, marginBottom: 8 },
  description: { fontSize: 14, lineHeight: 22 },
  infoRow: { flexDirection: "row", gap: 8, marginTop: 16, flexWrap: "wrap" },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  infoText: { fontSize: 12, fontWeight: "500" as const },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  materialTag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  materialText: { fontSize: 12 },
  optionsScroll: { marginBottom: 8 },
  colorChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 8,
  },
  colorChipText: { fontSize: 13, fontWeight: "500" as const },
  sizesRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  sizeChip: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  sizeText: { fontSize: 13, fontWeight: "600" as const },
  customizeBox: { borderWidth: 1, borderRadius: 12, overflow: "hidden", marginTop: 16 },
  customizeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 14,
  },
  customizeTitle: { flex: 1, fontSize: 14, fontWeight: "600" as const },
  customizeInput: {
    padding: 12,
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: "top",
  },
  reviewCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    gap: 6,
  },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  reviewName: { fontSize: 13, fontWeight: "600" as const },
  reviewComment: { fontSize: 13, lineHeight: 20 },
  reviewDate: { fontSize: 11 },
  cta: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  cartBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
  },
  cartBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" as const },
});
