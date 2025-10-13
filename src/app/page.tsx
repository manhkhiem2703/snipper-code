import HomePageClient from "@/components/HomePageClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code Snippets | Chia sẻ snippet cho developer",
  description: "Khám phá và chia sẻ các đoạn code snippet hữu ích cho developer.",
  keywords: ["code", "snippets", "developer", "react", "nodejs", "javascript"],
};

export default function HomePage() {
  return <HomePageClient />;
}
