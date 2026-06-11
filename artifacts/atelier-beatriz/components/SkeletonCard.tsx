import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useColors } from "@/hooks/useColors";

function Shimmer({ style }: { style?: object }) {
  const colors = useColors();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 700 }),
      -1,
      true
    );
  }, [opacity]);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[{ backgroundColor: colors.muted, borderRadius: 8 }, style, animStyle]}
    />
  );
}

export function SkeletonCard({ width = 180 }: { width?: number }) {
  return (
    <View style={[styles.container, { width }]}>
      <Shimmer style={{ width, height: width, borderRadius: 16 }} />
      <View style={styles.info}>
        <Shimmer style={styles.line} />
        <Shimmer style={[styles.line, { width: "60%" }]} />
        <Shimmer style={[styles.line, { width: "40%", marginTop: 4 }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  info: { padding: 10, gap: 6 },
  line: { height: 12, borderRadius: 6 },
});
