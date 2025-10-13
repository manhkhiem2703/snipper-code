import { ReactNode } from "react";

import "./globals.css"; 
import QueryProvider from "./provider/QueryProvider.";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/Header";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-gray-900 text-white">
        <QueryProvider>
          <AuthProvider>
            <Header />
            <main className="min-h-[calc(100vh-64px)]">{children}</main>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
