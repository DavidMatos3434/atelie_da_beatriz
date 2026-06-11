import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";

type PaymentMethod = "mbway" | "multibanco" | "stripe" | "paypal";

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string; desc: string }[] = [
  { id: "mbway", label: "MB Way", icon: "smartphone", desc: "Pagamento imediato" },
  { id: "multibanco", label: "Multibanco", icon: "credit-card", desc: "Referência gerada automaticamente" },
  { id: "stripe", label: "Cartão de Crédito", icon: "credit-card", desc: "Visa, Mastercard, Amex" },
  { id: "paypal", label: "PayPal", icon: "globe", desc: "Pagamento seguro" },
];

export default function CheckoutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mbway");
  const [isLoading, setIsLoading] = useState(false);

  const shipping = subtotal >= 80 ? 0 : 4.5;
  const total = subtotal + shipping;

  const handleOrder = async () => {
    if (!name || !email || !street || !city || !postalCode) {
      Alert.alert("Campos obrigatórios", "Por favor preenche todos os campos.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    clearCart();
    Alert.alert(
      "Encomenda realizada!",
      `Obrigada pela tua compra, ${name}! Irás receber um email de confirmação em ${email}.`,
      [{ text: "OK", onPress: () => router.replace("/(tabs)/profile") }]
    );
  };

  const Input = ({ label, value, onChangeText, placeholder, keyboardType }: any) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.inputLabel, { color: colors.foreground }]}>{label}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>Finalizar Compra</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: bottomPad + 120 }]}>
        {/* Address */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Dados de Entrega</Text>
        <Input label="Nome completo *" value={name} onChangeText={setName} placeholder="Maria Silva" />
        <Input label="Email *" value={email} onChangeText={setEmail} placeholder="email@exemplo.pt" keyboardType="email-address" />
        <Input label="Telemóvel" value={phone} onChangeText={setPhone} placeholder="+351 9XX XXX XXX" keyboardType="phone-pad" />
        <Input label="Morada *" value={street} onChangeText={setStreet} placeholder="Rua da Flor, 123" />
        <Input label="Cidade *" value={city} onChangeText={setCity} placeholder="Lisboa" />
        <Input label="Código Postal *" value={postalCode} onChangeText={setPostalCode} placeholder="1000-001" />

        {/* Payment */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Método de Pagamento</Text>
        {PAYMENT_METHODS.map((pm) => (
          <Pressable
            key={pm.id}
            style={[
              styles.paymentOption,
              {
                backgroundColor: paymentMethod === pm.id ? colors.highlight : colors.card,
                borderColor: paymentMethod === pm.id ? colors.primary : colors.border,
              },
            ]}
            onPress={() => setPaymentMethod(pm.id)}
          >
            <Feather name={pm.icon as any} size={20} color={paymentMethod === pm.id ? colors.primary : colors.mutedForeground} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.paymentLabel, { color: colors.foreground }]}>{pm.label}</Text>
              <Text style={[styles.paymentDesc, { color: colors.mutedForeground }]}>{pm.desc}</Text>
            </View>
            <View style={[styles.radio, { borderColor: paymentMethod === pm.id ? colors.primary : colors.border }]}>
              {paymentMethod === pm.id && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
            </View>
          </Pressable>
        ))}

        {/* Order Summary */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Resumo</Text>
        <View style={[styles.summary, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {items.map((item) => (
            <View key={item.product.id} style={styles.summaryRow}>
              <Text style={[styles.summaryItem, { color: colors.foreground }]} numberOfLines={1}>
                {item.product.name} × {item.quantity}
              </Text>
              <Text style={[styles.summaryPrice, { color: colors.foreground }]}>
                €{(item.product.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryItem, { color: colors.mutedForeground }]}>Portes</Text>
            <Text style={[styles.summaryPrice, { color: shipping === 0 ? colors.success : colors.foreground }]}>
              {shipping === 0 ? "Grátis" : `€${shipping.toFixed(2)}`}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: colors.foreground }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>€{total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.background, paddingBottom: bottomPad + 12, borderTopColor: colors.border }]}>
        <Pressable
          style={[styles.orderBtn, { backgroundColor: isLoading ? colors.muted : colors.primary }]}
          onPress={handleOrder}
          disabled={isLoading}
        >
          <Feather name="lock" size={16} color="#fff" />
          <Text style={styles.orderBtnText}>
            {isLoading ? "A processar..." : `Confirmar Encomenda · €${total.toFixed(2)}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  title: { fontSize: 18, fontWeight: "700" as const },
  scroll: { paddingHorizontal: 20, paddingTop: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "700" as const, marginTop: 20, marginBottom: 12 },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 13, fontWeight: "500" as const, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 10,
  },
  paymentLabel: { fontSize: 14, fontWeight: "600" as const },
  paymentDesc: { fontSize: 12 },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  summary: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 10 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryItem: { fontSize: 13, flex: 1, marginRight: 8 },
  summaryPrice: { fontSize: 13, fontWeight: "500" as const },
  divider: { height: 1, marginVertical: 4 },
  totalLabel: { fontSize: 15, fontWeight: "700" as const },
  totalValue: { fontSize: 18, fontWeight: "700" as const },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  orderBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
  },
  orderBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" as const },
});
