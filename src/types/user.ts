export interface IUser {
  id: string;
  name: string;
  email: string;
  role?: "user" | "admin";
  createdAt: string;
}
export interface ISessionUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}
