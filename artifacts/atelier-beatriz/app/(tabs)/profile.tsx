import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@/types";

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, orders, logout, isAdmin } = useAuth();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
          <Text style={[styles.title, { color: colors.foreground }]}>Perfil</Text>
        </View>
        <View style={styles.authPrompt}>
          <View style={[styles.avatarPlaceholder, { backgroundColor: colors.highlight }]}>
            <Feather name="user" size={40} color={colors.accent} />
          </View>
          <Text style={[styles.authTitle, { color: colors.foreground }]}>
            Bem-vindo ao Ateliê
          </Text>
          <Text style={[styles.authSub, { color: colors.mutedForeground }]}>
            Faz login para ver as tuas encomendas e gerir o teu perfil
          </Text>
          <Pressable
            style={[styles.authBtn, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/auth/login")}
          >
            <Text style={[styles.authBtnText, { color: colors.primaryForeground }]}>Entrar</Text>
          </Pressable>
          <Pressable onPress={() => router.push("/auth/register")}>
            <Text style={[styles.registerLink, { color: colors.accent }]}>
              Criar conta gratuita
            </Text>
          </Pressable>
        </View>
        <FloatingWhatsApp />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Perfil</Text>
        <Pressable onPress={logout}>
          <Feather name="log-out" size={20} color={colors.mutedForeground} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: bottomPad + 100 }]}
      >
        {/* User Info */}
        <View style={[styles.userCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.userName, { color: colors.foreground }]}>{user.name}</Text>
            <Text style={[styles.userEmail, { color: colors.mutedForeground }]}>{user.email}</Text>
            {isAdmin && (
              <View style={[styles.adminBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.adminBadgeText}>Administradora</Text>
              </View>
            )}
          </View>
        </View>

        {/* Admin Panel */}
        {isAdmin && (
          <Pressable
            style={[styles.menuItem, { backgroundColor: colors.highlight, borderColor: colors.accent }]}
            onPress={() => router.push("/admin")}
          >
            <View style={styles.menuLeft}>
              <Feather name="settings" size={18} color={colors.accent} />
              <Text style={[styles.menuText, { color: colors.accent, fontWeight: "700" as const }]}>
                Painel Administrador
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.accent} />
          </Pressable>
        )}

        {/* Orders */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Encomendas</Text>
        {orders.length === 0 ? (
          <View style={[styles.emptyOrders, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="package" size={28} color={colors.mutedForeground} />
            <Text style={[styles.emptyOrdersText, { color: colors.mutedForeground }]}>
              Sem encomendas ainda
            </Text>
          </View>
        ) : (
          orders.map((order) => (
            <View key={order.id} style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.orderHeader}>
                <Text style={[styles.orderId, { color: colors.foreground }]}>#{order.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: ORDER_STATUS_COLORS[order.status] + "20" }]}>
                  <Text style={[styles.statusText, { color: ORDER_STATUS_COLORS[order.status] }]}>
                    {ORDER_STATUS_LABELS[order.status]}
                  </Text>
                </View>
              </View>
              <Text style={[styles.orderDate, { color: colors.mutedForeground }]}>
                {new Date(order.date).toLocaleDateString("pt-PT")}
              </Text>
              <Text style={[styles.orderItems, { color: colors.mutedForeground }]}>
                {order.items.length} {order.items.length === 1 ? "produto" : "produtos"}
              </Text>
              <Text style={[styles.orderTotal, { color: colors.primary }]}>
                €{order.total.toFixed(2)}
              </Text>
            </View>
          ))
        )}

        {/* Menu Items */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Conta</Text>
        {[
          { icon: "map-pin", label: "Moradas", action: () => {} },
          { icon: "bell", label: "Notificações", action: () => {} },
          { icon: "help-circle", label: "Ajuda & Suporte", action: () => {} },
        ].map((item) => (
          <Pressable
            key={item.label}
            style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={item.action}
          >
            <View style={styles.menuLeft}>
              <Feather name={item.icon as any} size={18} color={colors.primary} />
              <Text style={[styles.menuText, { color: colors.foreground }]}>{item.label}</Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </Pressable>
        ))}
      </ScrollView>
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
  scroll: { paddingHorizontal: 20, paddingTop: 16, gap: 12 },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 4,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 22, fontWeight: "700" as const },
  userName: { fontSize: 16, fontWeight: "700" as const },
  userEmail: { fontSize: 13 },
  adminBadge: { marginTop: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, alignSelf: "flex-start" },
  adminBadgeText: { color: "#fff", fontSize: 10, fontWeight: "700" as const },
  sectionTitle: { fontSize: 16, fontWeight: "700" as const, marginTop: 8, marginBottom: 4 },
  orderCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
    marginBottom: 8,
  },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderId: { fontSize: 14, fontWeight: "700" as const },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "600" as const },
  orderDate: { fontSize: 12 },
  orderItems: { fontSize: 12 },
  orderTotal: { fontSize: 16, fontWeight: "700" as const },
  emptyOrders: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  emptyOrdersText: { fontSize: 14 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuText: { fontSize: 15 },
  authPrompt: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingHorizontal: 40 },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center" },
  authTitle: { fontSize: 22, fontWeight: "700" as const, textAlign: "center" },
  authSub: { fontSize: 14, textAlign: "center", lineHeight: 20 },
  authBtn: { paddingHorizontal: 40, paddingVertical: 14, borderRadius: 14, marginTop: 8, width: "100%" as any, alignItems: "center" },
  authBtnText: { fontSize: 16, fontWeight: "700" as const },
  registerLink: { fontSize: 14, fontWeight: "500" as const },
});
