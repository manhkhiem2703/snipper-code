// src/services/snippetService.ts
import { api } from "./apiClient";
import { ISnippet, PaginatedSnippets } from "@/types/snippet";

export interface GetAllSnippetsParams {
  page?: number;
  limit?: number;
  language?: string;
  tag?: string;
}

export interface ISnippetWithUser extends ISnippet {
  user?: { id: string; name?: string; email?: string };
  tags?: { tag: { name: string; slug: string } }[];
}

export const snippetService = {
  // 🔹 Lấy tất cả snippets (public)
  async getAll(params?: GetAllSnippetsParams): Promise<PaginatedSnippets> {
    const query = new URLSearchParams();
    if (params?.page) query.append("page", params.page.toString());
    if (params?.limit) query.append("limit", params.limit.toString());
    if (params?.language) query.append("language", params.language);
    if (params?.tag) query.append("tag", params.tag);

    const res = await api.get<PaginatedSnippets>(`/snippets?${query.toString()}`);
    return res.data;
  },

  // 🔹 Lấy snippet theo ID
  async getById(id: string): Promise<ISnippetWithUser> {
    const res = await api.get<ISnippetWithUser>(`/snippets/${id}`);
    return res.data;
  },

  // 🔹 Lấy snippets theo user cụ thể
// src/services/snippetService.ts
async getByUser(userId: string): Promise<ISnippetWithUser[]> {
  const res = await api.get<ISnippetWithUser[]>(`/users/${userId}/snippets`);
  return res.data;
},


  // 🔹 Tạo snippet mới
  async create(data: Omit<ISnippet, "id" | "createdAt" | "updatedAt">): Promise<ISnippetWithUser> {
    const res = await api.post<ISnippetWithUser>("/snippets", data);
    return res.data;
  },

  // 🔹 Cập nhật snippet
  async update(id: string, data: Partial<ISnippet>): Promise<ISnippetWithUser> {
    const res = await api.put<ISnippetWithUser>(`/snippets/${id}`, data);
    return res.data;
  },

  // 🔹 Xóa snippet
  async delete(id: string): Promise<{ success: boolean }> {
    const res = await api.delete<{ success: boolean }>(`/snippets/${id}`);
    return res.data;
  },

  // 🔹 Chạy code trực tiếp
  async runCode(code: string, language: string): Promise<{ output: string; execTime?: number }> {
    const res = await api.post<{ output: string; execTime?: number }>("/run", { code, language });
    return res.data;
  },

  // 🔹 Phân tích code
  async analyze(data: { code: string; language: string }): Promise<{ output: string; execTime: number; complexity?: string }> {
    const res = await api.post("/snippets/analyze", data);
    return res.data;
  },
};
