import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  FlatList,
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
import { useColors } from "@/hooks/useColors";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { CATEGORIES, ProductCategory } from "@/types";

type SortOption = "relevancia" | "preco_asc" | "preco_desc" | "avaliacao";

const SORT_LABELS: Record<SortOption, string> = {
  relevancia: "Relevância",
  preco_asc: "Preço: ↑",
  preco_desc: "Preço: ↓",
  avaliacao: "Avaliação",
};

export default function CatalogScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");
  const [sort, setSort] = useState<SortOption>("relevancia");
  const [showSort, setShowSort] = useState(false);

  const filtered = useMemo(() => {
    let list = MOCK_PRODUCTS;
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }
    return [...list].sort((a, b) => {
      if (sort === "preco_asc") return a.price - b.price;
      if (sort === "preco_desc") return b.price - a.price;
      if (sort === "avaliacao") return b.rating - a.rating;
      return 0;
    });
  }, [search, activeCategory, sort]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Catálogo</Text>
        <Pressable
          style={[styles.sortBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => setShowSort((v) => !v)}
        >
          <Feather name="sliders" size={14} color={colors.foreground} />
          <Text style={[styles.sortLabel, { color: colors.foreground }]}>{SORT_LABELS[sort]}</Text>
        </Pressable>
      </View>

      {/* Sort Dropdown */}
      {showSort && (
        <View style={[styles.sortDropdown, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.foreground }]}>
          {(Object.keys(SORT_LABELS) as SortOption[]).map((s) => (
            <Pressable
              key={s}
              style={[styles.sortOption, s === sort && { backgroundColor: colors.highlight }]}
              onPress={() => { setSort(s); setShowSort(false); }}
            >
              <Text style={[styles.sortOptionText, { color: colors.foreground }]}>{SORT_LABELS[s]}</Text>
              {s === sort && <Feather name="check" size={14} color={colors.primary} />}
            </Pressable>
          ))}
        </View>
      )}

      {/* Search */}
      <View style={[styles.searchContainer, { backgroundColor: colors.background }]}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.catsScroll, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.catsContent}
      >
        <CategoryPill
          label={`Todos (${MOCK_PRODUCTS.length})`}
          selected={activeCategory === "all"}
          onPress={() => setActiveCategory("all")}
        />
        {CATEGORIES.map((cat) => {
          const count = MOCK_PRODUCTS.filter((p) => p.category === cat.id).length;
          return (
            <CategoryPill
              key={cat.id}
              label={`${cat.name} (${count})`}
              selected={activeCategory === cat.id}
              onPress={() => setActiveCategory(cat.id)}
            />
          );
        })}
      </ScrollView>

      {/* Results count */}
      <View style={[styles.resultsBar, { backgroundColor: colors.background }]}>
        <Text style={[styles.resultsText, { color: colors.mutedForeground }]}>
          {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
        </Text>
      </View>

      {/* Product Grid */}
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: Platform.OS === "web" ? 120 : 100 },
        ]}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ProductCard product={item} width={160} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="search" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Nenhum produto encontrado
            </Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
              Tenta alterar os filtros de pesquisa
            </Text>
          </View>
        }
      />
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
  sortBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
  },
  sortLabel: { fontSize: 13, fontWeight: "500" as const },
  sortDropdown: {
    position: "absolute",
    top: 90,
    right: 20,
    zIndex: 100,
    borderRadius: 12,
    borderWidth: 1,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    overflow: "hidden",
  },
  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 24,
  },
  sortOptionText: { fontSize: 14 },
  searchContainer: { paddingHorizontal: 20, paddingVertical: 10 },
  catsScroll: { maxHeight: 50 },
  catsContent: { paddingHorizontal: 20, paddingBottom: 10 },
  resultsBar: { paddingHorizontal: 20, paddingBottom: 8 },
  resultsText: { fontSize: 12 },
  grid: { paddingHorizontal: 16 },
  row: { justifyContent: "space-between" },
  empty: { alignItems: "center", paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 18, fontWeight: "600" as const },
  emptySub: { fontSize: 14 },
});
