// src/types/snippet.ts
import { IUser } from "./user";

export interface ISnippet {
  id: string;
  title: string;
  code: string;
  language: string;
  description?: string;
  complexity?: string;
  public: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface ISnippetWithUser extends ISnippet {
  user?: IUser;
  tags?: { tag: { name: string; slug: string } }[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  lastPage: number;
  limit: number;
}

// ✅ Chuẩn kiểu trả về khi phân trang
export interface PaginatedSnippets {
  data: ISnippetWithUser[];
  meta: PaginationMeta;
}
