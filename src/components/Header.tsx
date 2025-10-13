"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Header() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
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
            <span className="mr-4">Hello, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
}
