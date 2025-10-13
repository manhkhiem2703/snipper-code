import { api } from "./apiClient";
import { IUser } from "@/types/user";

export interface ILoginPayload { email: string; password: string; }
export interface IRegisterPayload { name?: string; email: string; password: string; }

export const authService = {
  async register(data: IRegisterPayload): Promise<IUser> {
    const res = await api.post<IUser>("/auth/register", data, { withCredentials: true });
    return res.data;
  },

  async login(data: ILoginPayload): Promise<IUser> {
    const res = await api.post<IUser>("/auth/login", data, { withCredentials: true });
    // cookie đã set, gọi me để lấy user hiện tại
    const userRes = await api.get<IUser>("/auth/me", { withCredentials: true });
    return userRes.data;
  },

  async logout(): Promise<void> {
    await api.post("/auth/logout", null, { withCredentials: true });
  },

  async me(): Promise<IUser> {
    const res = await api.get<IUser>("/auth/me", { withCredentials: true });
    return res.data;
  },
};
