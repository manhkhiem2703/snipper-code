"use client";

import { createContext, useContext, ReactNode } from "react";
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

  // fetch user hiện tại
  const { data: user, isLoading, refetch } = useQuery<IUser>({
    queryKey: ["me"],
    queryFn: authService.me,
    staleTime: Infinity,
    retry: false,
  });

  const login = async (email: string, password: string) => {
    await authService.login({ email, password });
    await refetch(); // cập nhật user
  };

  const logout = async () => {
    await authService.logout();
    queryClient.removeQueries({ queryKey: ["me"] });
  };

  const refreshUser = () => refetch();

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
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
