import { api } from "./apiClient";
import { IUser } from "@/types/user";

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IRegisterPayload {
  name?: string;
  email: string;
  password: string;
}

export const authService = {
  // 🔹 Đăng ký user
  async register(data: IRegisterPayload): Promise<IUser> {
    const res = await api.post<IUser>("/auth/register", data, { withCredentials: true });
    return res.data;
  },

  // 🔹 Đăng nhập
  async login(data: ILoginPayload): Promise<IUser> {
    // Gọi API login, cookie JWT sẽ được set
   const res =  await api.post("/auth/login", data, { withCredentials: true });
    // Sau đó gọi lại me để lấy user hiện tại
    // const userRes = await api.get<IUser>("/auth/me", { withCredentials: true });
    return res.data;
  },

  // 🔹 Logout
  async logout(): Promise<{ success: boolean }> {
    const res = await api.post<{ success: boolean }>("/auth/logout", null, { withCredentials: true });
    return res.data;
  },

  // 🔹 Lấy user hiện tại
  async me(): Promise<IUser> {
    const res = await api.get<IUser>("/auth/me", { withCredentials: true });
    return res.data;
  },
};
