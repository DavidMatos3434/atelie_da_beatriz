import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function LoginScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Erro", "Preenche o email e a password.");
      return;
    }
    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);
    if (success) {
      router.replace("/(tabs)/profile");
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: topPad }]} keyboardShouldPersistTaps="handled">
        {/* Back */}
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>

        {/* Logo Area */}
        <View style={styles.logoArea}>
          <View style={[styles.logoCircle, { backgroundColor: colors.highlight }]}>
            <Feather name="scissors" size={36} color={colors.accent} />
          </View>
          <Text style={[styles.brandName, { color: colors.foreground }]}>Ateliê da Beatriz</Text>
          <Text style={[styles.brandSub, { color: colors.mutedForeground }]}>Crochê & Tricô Artesanal</Text>
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>Bem-vinda de volta</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Entra na tua conta para ver encomendas e favoritos
        </Text>

        {/* Form */}
        <View style={styles.form}>
          <View style={[styles.inputBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="mail" size={16} color={colors.mutedForeground} />
            <TextInput
              style={[styles.input, { color: colors.foreground }]}
              placeholder="Email"
              placeholderTextColor={colors.mutedForeground}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={[styles.inputBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="lock" size={16} color={colors.mutedForeground} />
            <TextInput
              style={[styles.input, { color: colors.foreground }]}
              placeholder="Password"
              placeholderTextColor={colors.mutedForeground}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <Pressable style={styles.forgotLink}>
            <Text style={[styles.forgotText, { color: colors.accent }]}>Esqueceste a password?</Text>
          </Pressable>

          <Pressable
            style={[styles.loginBtn, { backgroundColor: isLoading ? colors.muted : colors.primary }]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={[styles.loginBtnText, { color: colors.primaryForeground }]}>
              {isLoading ? "A entrar..." : "Entrar"}
            </Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            <Text style={[styles.dividerText, { color: colors.mutedForeground }]}>ou</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          </View>

          {/* Social Logins */}
          {[
            { icon: "globe", label: "Continuar com Google" },
            ...(Platform.OS === "ios" ? [{ icon: "smartphone", label: "Continuar com Apple" }] : []),
          ].map((s) => (
            <Pressable
              key={s.label}
              style={[styles.socialBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Feather name={s.icon as any} size={18} color={colors.foreground} />
              <Text style={[styles.socialBtnText, { color: colors.foreground }]}>{s.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.registerRow}>
          <Text style={[styles.registerText, { color: colors.mutedForeground }]}>Não tens conta? </Text>
          <Pressable onPress={() => router.replace("/auth/register")}>
            <Text style={[styles.registerLink, { color: colors.primary }]}>Criar conta</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 40 },
  backBtn: { marginBottom: 20, width: 40 },
  logoArea: { alignItems: "center", marginBottom: 32 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  brandName: { fontSize: 22, fontWeight: "700" as const, letterSpacing: -0.3 },
  brandSub: { fontSize: 13, marginTop: 2 },
  title: { fontSize: 26, fontWeight: "700" as const, letterSpacing: -0.5, marginBottom: 6 },
  subtitle: { fontSize: 14, lineHeight: 20, marginBottom: 28 },
  form: { gap: 12 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  input: { flex: 1, fontSize: 15, paddingVertical: 0 },
  forgotLink: { alignSelf: "flex-end" },
  forgotText: { fontSize: 13, fontWeight: "500" as const },
  loginBtn: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
  },
  loginBtnText: { fontSize: 16, fontWeight: "700" as const },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 4 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 13 },
  socialBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  socialBtnText: { fontSize: 15, fontWeight: "500" as const },
  registerRow: { flexDirection: "row", justifyContent: "center", marginTop: 28 },
  registerText: { fontSize: 14 },
  registerLink: { fontSize: 14, fontWeight: "600" as const },
});
