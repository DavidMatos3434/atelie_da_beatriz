import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryPill } from "@/components/CategoryPill";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { ProductCategory, CATEGORIES } from "@/types";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { totalItems } = useCart();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const featured = MOCK_PRODUCTS.filter((p) => p.isFeatured);
  const bestSellers = MOCK_PRODUCTS.filter((p) => p.isBestSeller);
  const newProducts = MOCK_PRODUCTS.filter((p) => p.isNew);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View>
          <Text style={[styles.brandSub, { color: colors.accent }]}>Ateliê da Beatriz</Text>
          <Text style={[styles.brandName, { color: colors.foreground }]}>Crochê & Tricô</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable onPress={() => router.push("/auth/login")} style={styles.headerBtn}>
            <Feather name="user" size={22} color={colors.foreground} />
          </Pressable>
          <Pressable onPress={() => router.push("/(tabs)/cart")} style={styles.headerBtn}>
            <Feather name="shopping-bag" size={22} color={colors.foreground} />
            {totalItems > 0 && (
              <View style={[styles.cartBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.cartBadgeText}>{totalItems}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: Platform.OS === "web" ? 120 : 100 }]}
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar value={search} onChangeText={setSearch} />
        </View>

        {/* Hero Banner */}
        <Pressable style={styles.heroContainer} onPress={() => router.push("/(tabs)/catalog")}>
          <Image
            source={require("@/assets/images/hero_banner.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(26,15,10,0.8)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroTag}>Nova Coleção</Text>
            <Text style={styles.heroTitle}>Primavera 2025</Text>
            <Text style={styles.heroSub}>Peças únicas, feitas com amor</Text>
            <View style={[styles.heroBtn]}>
              <Text style={styles.heroBtnText}>Ver coleção</Text>
              <Feather name="arrow-right" size={14} color="#FAF7F2" />
            </View>
          </View>
        </Pressable>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Categorias</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            <CategoryPill
              label="Todos"
              selected={activeCategory === "all"}
              onPress={() => setActiveCategory("all")}
            />
            {CATEGORIES.map((cat) => (
              <CategoryPill
                key={cat.id}
                label={cat.name}
                selected={activeCategory === cat.id}
                onPress={() => setActiveCategory(cat.id)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Em Destaque</Text>
            <Pressable onPress={() => router.push("/(tabs)/catalog")}>
              <Text style={[styles.seeAll, { color: colors.accent }]}>Ver todos</Text>
            </Pressable>
          </View>
          <FlatList
            data={featured}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ marginRight: 12 }}>
                <ProductCard product={item} width={180} />
              </View>
            )}
            scrollEnabled={featured.length > 2}
          />
        </View>

        {/* New Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Novidades</Text>
            <Pressable onPress={() => router.push("/(tabs)/catalog")}>
              <Text style={[styles.seeAll, { color: colors.accent }]}>Ver todos</Text>
            </Pressable>
          </View>
          <FlatList
            data={newProducts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ marginRight: 12 }}>
                <ProductCard product={item} width={180} />
              </View>
            )}
            scrollEnabled={newProducts.length > 2}
          />
        </View>

        {/* Best Sellers */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Mais Vendidos</Text>
          </View>
          <FlatList
            data={bestSellers}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ marginRight: 12 }}>
                <ProductCard product={item} width={180} />
              </View>
            )}
            scrollEnabled={bestSellers.length > 2}
          />
        </View>

        {/* Craft Banner */}
        <View style={[styles.craftBanner, { backgroundColor: colors.highlight, borderColor: colors.border }]}>
          <Feather name="scissors" size={24} color={colors.accent} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.craftTitle, { color: colors.foreground }]}>Peça Personalizada?</Text>
            <Text style={[styles.craftSub, { color: colors.mutedForeground }]}>
              Contamos-te sobre os nossos produtos artesanais
            </Text>
          </View>
          <Pressable
            style={[styles.craftBtn, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/(tabs)/catalog")}
          >
            <Text style={[styles.craftBtnText, { color: colors.primaryForeground }]}>Explorar</Text>
          </Pressable>
        </View>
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
  brandSub: { fontSize: 11, fontWeight: "600" as const, letterSpacing: 2, textTransform: "uppercase" },
  brandName: { fontSize: 22, fontWeight: "700" as const, letterSpacing: -0.5 },
  headerActions: { flexDirection: "row", gap: 8 },
  headerBtn: { padding: 6, position: "relative" },
  cartBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 9, fontWeight: "700" as const },
  scroll: { paddingHorizontal: 0 },
  searchContainer: { paddingHorizontal: 20, paddingVertical: 12 },
  heroContainer: {
    marginHorizontal: 20,
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 24,
  },
  heroImage: { width: "100%", height: "100%" },
  heroContent: { position: "absolute", bottom: 20, left: 20, right: 20 },
  heroTag: {
    color: "#C4977A",
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  heroTitle: {
    color: "#FAF7F2",
    fontSize: 26,
    fontWeight: "700" as const,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  heroSub: { color: "rgba(250,247,242,0.8)", fontSize: 13, marginBottom: 10 },
  heroBtn: { flexDirection: "row", alignItems: "center", gap: 6 },
  heroBtnText: {
    color: "#FAF7F2",
    fontSize: 13,
    fontWeight: "600" as const,
    textDecorationLine: "underline",
  },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700" as const, letterSpacing: -0.3 },
  seeAll: { fontSize: 13, fontWeight: "500" as const },
  categoriesScroll: { paddingLeft: 20 },
  craftBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  craftTitle: { fontSize: 14, fontWeight: "700" as const },
  craftSub: { fontSize: 12, marginTop: 2 },
  craftBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  craftBtnText: { fontSize: 13, fontWeight: "600" as const },
});
