import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/data/mockData";
import { useColors } from "@/hooks/useColors";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FloatingWhatsApp() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    scale.value = withSpring(0.9, {}, () => {
      scale.value = withSpring(1);
    });
    const number = WHATSAPP_NUMBER.replace(/\D/g, "");
    const message = encodeURIComponent(WHATSAPP_MESSAGE);
    const url = `https://wa.me/${number}?text=${message}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      Linking.openURL(url);
    }
  };

  return (
    <AnimatedPressable
      style={[
        styles.fab,
        animStyle,
        {
          backgroundColor: "#25D366",
          bottom: insets.bottom + 90,
        },
      ]}
      onPress={handlePress}
    >
      <Feather name="message-circle" size={24} color="#fff" />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 16,
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
});
