import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface Props {
  rating: number;
  reviewCount?: number;
  size?: number;
}

export function StarRating({ rating, reviewCount, size = 14 }: Props) {
  const colors = useColors();
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <View style={styles.container}>
      {stars.map((star) => (
        <Feather
          key={star}
          name="star"
          size={size}
          color={star <= Math.round(rating) ? "#F39C12" : colors.border}
        />
      ))}
      {reviewCount !== undefined && (
        <Text style={[styles.count, { color: colors.mutedForeground, fontSize: size - 2 }]}>
          ({reviewCount})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", gap: 2 },
  count: { marginLeft: 4 },
});
