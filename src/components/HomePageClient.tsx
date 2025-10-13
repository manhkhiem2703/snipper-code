"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLoginClick = () => router.push("/auth/login");
  const handleLogoutClick = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <header className="p-4 bg-gray-800 text-white flex justify-between items-center">
      <h1 className="font-bold cursor-pointer" onClick={() => router.push("/")}>
        My App
      </h1>

      <div>
        {loading ? (
          <span>Loading...</span>
        ) : user ? (
          <>
            <span className="mr-4">Hello, {user.name || user.email}</span>
            <button
              onClick={handleLogoutClick}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={handleLoginClick}
            className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
}
