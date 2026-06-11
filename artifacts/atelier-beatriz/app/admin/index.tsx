import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@/types";

const STATS = [
  { label: "Produtos", value: MOCK_PRODUCTS.length.toString(), icon: "package", color: "#7B4F2E" },
  { label: "Encomendas", value: "2", icon: "shopping-bag", color: "#C4774A" },
  { label: "Receita", value: "€186.90", icon: "trending-up", color: "#6B8E5A" },
  { label: "Clientes", value: "12", icon: "users", color: "#8E44AD" },
];

export default function AdminScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, orders, isAdmin } = useAuth();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const [activeTab, setActiveTab] = useState<"visao" | "produtos" | "encomendas">("visao");

  if (!isAdmin) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.accessDenied}>
          <Feather name="lock" size={40} color={colors.mutedForeground} />
          <Text style={[styles.accessTitle, { color: colors.foreground }]}>Acesso negado</Text>
          <Text style={[styles.accessSub, { color: colors.mutedForeground }]}>
            Apenas administradores têm acesso a esta área.
          </Text>
          <Pressable
            style={[styles.backBtn2, { backgroundColor: colors.primary }]}
            onPress={() => router.back()}
          >
            <Text style={[styles.backBtnText, { color: colors.primaryForeground }]}>Voltar</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View>
          <Text style={[styles.title, { color: colors.foreground }]}>Painel Admin</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Olá, {user?.name}</Text>
        </View>
        <View style={{ width: 22 }} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsRow, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        {(["visao", "produtos", "encomendas"] as const).map((tab) => (
          <Pressable
            key={tab}
            style={[styles.tab, activeTab === tab && { borderBottomColor: colors.primary }]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.mutedForeground }]}>
              {tab === "visao" ? "Visão Geral" : tab === "produtos" ? "Produtos" : "Encomendas"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {activeTab === "visao" && (
          <>
            {/* Stats */}
            <View style={styles.statsGrid}>
              {STATS.map((stat) => (
                <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={[styles.statIcon, { backgroundColor: stat.color + "20" }]}>
                    <Feather name={stat.icon as any} size={20} color={stat.color} />
                  </View>
                  <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {/* Quick Actions */}
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Ações Rápidas</Text>
            {[
              { icon: "plus-circle", label: "Adicionar Produto", desc: "Cria um novo produto no catálogo", color: colors.primary },
              { icon: "tag", label: "Gestão de Cupões", desc: "Cria e gere códigos de desconto", color: colors.accent },
              { icon: "star", label: "Produtos em Destaque", desc: "Seleciona produtos para a homepage", color: "#F39C12" },
              { icon: "bar-chart-2", label: "Relatórios", desc: "Vendas, receita e estatísticas", color: "#8E44AD" },
            ].map((action) => (
              <Pressable
                key={action.label}
                style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={[styles.actionIcon, { backgroundColor: action.color + "20" }]}>
                  <Feather name={action.icon as any} size={20} color={action.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
                  <Text style={[styles.actionDesc, { color: colors.mutedForeground }]}>{action.desc}</Text>
                </View>
                <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
              </Pressable>
            ))}
          </>
        )}

        {activeTab === "produtos" && (
          <>
            <View style={styles.listHeader}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Produtos ({MOCK_PRODUCTS.length})</Text>
              <Pressable style={[styles.addBtn, { backgroundColor: colors.primary }]}>
                <Feather name="plus" size={14} color="#fff" />
                <Text style={styles.addBtnText}>Novo</Text>
              </Pressable>
            </View>
            {MOCK_PRODUCTS.map((product) => (
              <View key={product.id} style={[styles.productRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.productDot, { backgroundColor: product.inStock ? colors.success : colors.destructive }]} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.productName, { color: colors.foreground }]} numberOfLines={1}>{product.name}</Text>
                  <Text style={[styles.productMeta, { color: colors.mutedForeground }]}>
                    €{product.price.toFixed(2)} · {product.category}
                  </Text>
                </View>
                <View style={styles.productActions}>
                  <Pressable style={[styles.iconBtn, { backgroundColor: colors.highlight }]}>
                    <Feather name="edit-2" size={14} color={colors.primary} />
                  </Pressable>
                  <Pressable style={[styles.iconBtn, { backgroundColor: "#E74C3C20" }]}>
                    <Feather name="trash-2" size={14} color={colors.destructive} />
                  </Pressable>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === "encomendas" && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Encomendas ({orders.length})</Text>
            {orders.map((order) => (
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
                <View style={styles.orderFooter}>
                  <Text style={[styles.orderItems, { color: colors.mutedForeground }]}>
                    {order.items.length} {order.items.length === 1 ? "produto" : "produtos"}
                  </Text>
                  <Text style={[styles.orderTotal, { color: colors.primary }]}>€{order.total.toFixed(2)}</Text>
                </View>
                <View style={styles.statusBtns}>
                  {(["confirmado", "em_producao", "enviado"] as const).map((s) => (
                    <Pressable
                      key={s}
                      style={[styles.statusBtn, { backgroundColor: colors.highlight, borderColor: colors.border }]}
                    >
                      <Text style={[styles.statusBtnText, { color: colors.foreground }]}>
                        {ORDER_STATUS_LABELS[s]}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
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
  title: { fontSize: 20, fontWeight: "700" as const },
  headerSub: { fontSize: 13 },
  tabsRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    paddingHorizontal: 20,
  },
  tab: {
    paddingVertical: 12,
    marginRight: 20,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabText: { fontSize: 14, fontWeight: "600" as const },
  scroll: { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 60 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 24 },
  statCard: {
    width: "47%",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  statIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  statValue: { fontSize: 22, fontWeight: "700" as const },
  statLabel: { fontSize: 13 },
  sectionTitle: { fontSize: 16, fontWeight: "700" as const, marginBottom: 12 },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  actionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 14, fontWeight: "600" as const },
  actionDesc: { fontSize: 12, marginTop: 2 },
  listHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  addBtnText: { color: "#fff", fontSize: 13, fontWeight: "600" as const },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  productDot: { width: 8, height: 8, borderRadius: 4 },
  productName: { fontSize: 13, fontWeight: "600" as const },
  productMeta: { fontSize: 12, marginTop: 2 },
  productActions: { flexDirection: "row", gap: 6 },
  iconBtn: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  orderCard: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, gap: 6 },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderId: { fontSize: 14, fontWeight: "700" as const },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "600" as const },
  orderDate: { fontSize: 12 },
  orderFooter: { flexDirection: "row", justifyContent: "space-between" },
  orderItems: { fontSize: 12 },
  orderTotal: { fontSize: 15, fontWeight: "700" as const },
  statusBtns: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 },
  statusBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1 },
  statusBtnText: { fontSize: 11 },
  accessDenied: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingHorizontal: 40 },
  accessTitle: { fontSize: 20, fontWeight: "700" as const },
  accessSub: { fontSize: 14, textAlign: "center" },
  backBtn2: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  backBtnText: { fontSize: 15, fontWeight: "600" as const },
});
