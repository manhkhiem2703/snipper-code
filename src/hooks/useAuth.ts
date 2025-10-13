"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService, ILoginPayload, IRegisterPayload } from "@/services/authService";
import { IUser } from "@/types/user";

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // 🔹 Khi app load, tự động check user hiện tại
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const me = await authService.me();
        setUser(me);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // 🔹 Đăng ký
  const register = async (data: IRegisterPayload) => {
    try {
      setLoading(true);
      setError(null);
      await authService.register(data);

      // Sau khi đăng ký thì tự đăng nhập luôn
      await login({ email: data.email, password: data.password });
    } catch (err: any) {
      setError(err?.response?.data?.error || "Register failed");
      setLoading(false);
    }
  };

  // 🔹 Đăng nhập
  const login = async (data: ILoginPayload) => {
    try {
      setLoading(true);
      setError(null);
      const res = await authService.login(data);
      setUser(res);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.error || "Login failed");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Đăng xuất
  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      router.push("/login");
    }
  };

  // 🔹 Làm mới thông tin user
  const refreshUser = async () => {
    try {
      const me = await authService.me();
      setUser(me);
    } catch {
      setUser(null);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    refreshUser,
  };
}
