"use client";

import { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/services/authService";
import { IUser } from "@/types/user";

interface AuthContextType {
  user: IUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [localUser, setLocalUser] = useState<IUser | null>(null);

  // React Query fetch /me khi load app
  const { data: user, isLoading, refetch } = useQuery<IUser>({
    queryKey: ["me"],
    queryFn: authService.me,
    staleTime: Infinity,
    retry: false,
  });

  // Nếu React Query có user thì đồng bộ lại
  useEffect(() => {
    if (user) setLocalUser(user);
  }, [user]);

  const login = async (email: string, password: string) => {
    const loggedUser = await authService.login({ email, password });
    // ✅ Gán user ngay lập tức để UI đổi trạng thái
    setLocalUser(loggedUser);
    // ✅ Cập nhật React Query cache
    queryClient.setQueryData(["me"], loggedUser);
  };

  const logout = async () => {
    await authService.logout();
    document.cookie = "token=; path=/; max-age=0";
    setLocalUser(null);
    queryClient.removeQueries({ queryKey: ["me"] });
  };

  const refreshUser = () => refetch();

  return (
    <AuthContext.Provider
      value={{
        user: localUser,
        loading: isLoading,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
