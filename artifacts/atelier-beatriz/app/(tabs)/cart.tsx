import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CartItemRow } from "@/components/CartItemRow";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";

const SHIPPING_RATE = 4.5;
const FREE_SHIPPING_THRESHOLD = 80;

export default function CartScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE;
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount + shipping;

  const handleCoupon = () => {
    if (coupon.toUpperCase() === "BEATRIZ10") {
      setCouponApplied(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  if (items.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
          <Text style={[styles.title, { color: colors.foreground }]}>Carrinho</Text>
        </View>
        <View style={styles.empty}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.highlight }]}>
            <Feather name="shopping-bag" size={36} color={colors.accent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Carrinho vazio</Text>
          <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
            Adiciona produtos ao carrinho para continuar
          </Text>
          <Pressable
            style={[styles.shopBtn, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/(tabs)/catalog")}
          >
            <Text style={[styles.shopBtnText, { color: colors.primaryForeground }]}>
              Ver produtos
            </Text>
          </Pressable>
        </View>
        <FloatingWhatsApp />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Carrinho ({items.length})</Text>
        <Pressable onPress={clearCart}>
          <Text style={[styles.clearBtn, { color: colors.destructive }]}>Limpar</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={[styles.list, { paddingBottom: 200 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CartItemRow item={item} />}
        ListFooterComponent={
          <View>
            {/* Coupon */}
            <View style={[styles.couponBox, { borderColor: colors.border }]}>
              <TextInput
                style={[styles.couponInput, { color: colors.foreground, backgroundColor: colors.card }]}
                placeholder="Código de desconto (BEATRIZ10)"
                placeholderTextColor={colors.mutedForeground}
                value={coupon}
                onChangeText={setCoupon}
                autoCapitalize="characters"
              />
              <Pressable
                style={[styles.couponBtn, { backgroundColor: couponApplied ? colors.success : colors.primary }]}
                onPress={handleCoupon}
                disabled={couponApplied}
              >
                <Text style={[styles.couponBtnText, { color: "#fff" }]}>
                  {couponApplied ? "Aplicado!" : "Aplicar"}
                </Text>
              </Pressable>
            </View>

            {/* Summary */}
            <View style={[styles.summary, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Subtotal</Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>€{subtotal.toFixed(2)}</Text>
              </View>
              {discount > 0 && (
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: colors.success }]}>Desconto (10%)</Text>
                  <Text style={[styles.summaryValue, { color: colors.success }]}>-€{discount.toFixed(2)}</Text>
                </View>
              )}
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Portes</Text>
                <Text style={[styles.summaryValue, { color: shipping === 0 ? colors.success : colors.foreground }]}>
                  {shipping === 0 ? "Grátis" : `€${shipping.toFixed(2)}`}
                </Text>
              </View>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <Text style={[styles.freeShipping, { color: colors.accent }]}>
                  Faltam €{(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} para portes grátis
                </Text>
              )}
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <View style={styles.summaryRow}>
                <Text style={[styles.totalLabel, { color: colors.foreground }]}>Total</Text>
                <Text style={[styles.totalValue, { color: colors.primary }]}>€{total.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        }
      />

      {/* Checkout Button */}
      <View style={[styles.checkoutContainer, { backgroundColor: colors.background, paddingBottom: bottomPad + 12, borderTopColor: colors.border }]}>
        <Pressable
          style={[styles.checkoutBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push("/checkout")}
        >
          <Feather name="lock" size={16} color={colors.primaryForeground} />
          <Text style={[styles.checkoutText, { color: colors.primaryForeground }]}>
            Finalizar Compra · €{total.toFixed(2)}
          </Text>
        </Pressable>
      </View>
      <FloatingWhatsApp />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  title: { fontSize: 24, fontWeight: "700" as const, letterSpacing: -0.5 },
  clearBtn: { fontSize: 14 },
  list: { paddingHorizontal: 20, paddingTop: 16 },
  couponBox: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    borderTopWidth: 1,
    paddingTop: 16,
  },
  couponInput: {
    flex: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  couponBtn: {
    paddingHorizontal: 16,
    borderRadius: 10,
    justifyContent: "center",
  },
  couponBtnText: { fontSize: 14, fontWeight: "600" as const },
  summary: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
    marginBottom: 16,
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: "500" as const },
  freeShipping: { fontSize: 12, fontStyle: "italic" },
  divider: { height: 1, marginVertical: 4 },
  totalLabel: { fontSize: 16, fontWeight: "700" as const },
  totalValue: { fontSize: 20, fontWeight: "700" as const },
  checkoutContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
  },
  checkoutText: { fontSize: 16, fontWeight: "700" as const },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { fontSize: 20, fontWeight: "700" as const },
  emptySub: { fontSize: 14, textAlign: "center", paddingHorizontal: 40 },
  shopBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  shopBtnText: { fontSize: 15, fontWeight: "600" as const },
});
