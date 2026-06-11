import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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

export default function RegisterScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Erro", "Preenche todos os campos.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Erro", "A password deve ter pelo menos 6 caracteres.");
      return;
    }
    setIsLoading(true);
    await register(name, email, password);
    setIsLoading(false);
    router.replace("/(tabs)/profile");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: topPad }]} keyboardShouldPersistTaps="handled">
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>

        <View style={styles.logoArea}>
          <View style={[styles.logoCircle, { backgroundColor: colors.highlight }]}>
            <Feather name="heart" size={36} color={colors.accent} />
          </View>
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>Criar conta</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Junta-te à comunidade do Ateliê da Beatriz
        </Text>

        <View style={styles.form}>
          {[
            { icon: "user", label: "Nome", value: name, onChange: setName, type: "default" as const },
            { icon: "mail", label: "Email", value: email, onChange: setEmail, type: "email-address" as const },
          ].map((field) => (
            <View
              key={field.label}
              style={[styles.inputBox, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Feather name={field.icon as any} size={16} color={colors.mutedForeground} />
              <TextInput
                style={[styles.input, { color: colors.foreground }]}
                placeholder={field.label}
                placeholderTextColor={colors.mutedForeground}
                value={field.value}
                onChangeText={field.onChange}
                keyboardType={field.type}
                autoCapitalize={field.type === "default" ? "words" : "none"}
              />
            </View>
          ))}

          <View style={[styles.inputBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="lock" size={16} color={colors.mutedForeground} />
            <TextInput
              style={[styles.input, { color: colors.foreground }]}
              placeholder="Password (mínimo 6 caracteres)"
              placeholderTextColor={colors.mutedForeground}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <Pressable
            style={[styles.registerBtn, { backgroundColor: isLoading ? colors.muted : colors.primary }]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            <Text style={[styles.registerBtnText, { color: colors.primaryForeground }]}>
              {isLoading ? "A criar conta..." : "Criar conta"}
            </Text>
          </Pressable>
        </View>

        <Text style={[styles.terms, { color: colors.mutedForeground }]}>
          Ao criares conta aceitas os nossos Termos de Serviço e Política de Privacidade.
        </Text>

        <View style={styles.loginRow}>
          <Text style={[styles.loginText, { color: colors.mutedForeground }]}>Já tens conta? </Text>
          <Pressable onPress={() => router.replace("/auth/login")}>
            <Text style={[styles.loginLink, { color: colors.primary }]}>Entrar</Text>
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
  logoArea: { alignItems: "center", marginBottom: 24 },
  logoCircle: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center" },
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
  registerBtn: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
  },
  registerBtnText: { fontSize: 16, fontWeight: "700" as const },
  terms: { fontSize: 11, textAlign: "center", lineHeight: 16, marginTop: 20, paddingHorizontal: 20 },
  loginRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  loginText: { fontSize: 14 },
  loginLink: { fontSize: 14, fontWeight: "600" as const },
});
