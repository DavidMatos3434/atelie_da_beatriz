import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { User, Order } from "@/types";
import { MOCK_ORDERS } from "@/data/mockData";

interface AuthContextType {
  user: User | null;
  orders: Order[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const STORAGE_KEY = "@atelier_user";

const ADMIN_EMAIL = "beatriz@atelier.pt";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) setUser(JSON.parse(data));
      setIsLoading(false);
    });
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    const mockUser: User = {
      id: Date.now().toString(),
      name: email === ADMIN_EMAIL ? "Beatriz Matos" : email.split("@")[0],
      email,
      isAdmin: email === ADMIN_EMAIL,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    return true;
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string): Promise<boolean> => {
    const mockUser: User = {
      id: Date.now().toString(),
      name,
      email,
      isAdmin: email === ADMIN_EMAIL,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        orders: user ? MOCK_ORDERS : [],
        isLoading,
        login,
        register,
        logout,
        isAdmin: user?.isAdmin ?? false,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
