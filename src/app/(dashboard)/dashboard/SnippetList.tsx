"use client";
import React, { useEffect, useState } from "react";
import { SnippetToolbar } from "./SnippetToolbar";
import { SnippetCard } from "./SnippetCard";
import { ISnippet } from "@/types/snippet";
import { snippetService } from "@/services/snippetService";
import { useAuth } from "@/hooks/useAuth";

export default function SnippetList() {
  const [snippets, setSnippets] = useState<ISnippet[]>([]);
  const [filtered, setFiltered] = useState<ISnippet[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");

  const { user, loading: authLoading } = useAuth();
  console.log(user?.id)

console.log('snippets',snippets)
console.log('filtered',snippets)
  const fetchSnippetsByUser = async (userId: string) => {
  try {
    setLoading(true);
    const res = await snippetService.getByUser(userId); // kiểu PaginatedSnippets
    setSnippets(res);
    setFiltered(res);
  } catch (err) {
    console.error("❌ Fetch snippets by user failed:", err);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    if (authLoading) return; // ⏳ Đợi auth load xong
    if (!user?.id) {
      console.warn("⚠️ Chưa có user, không thể fetch snippets");
      setLoading(false);
      return;
    }
    fetchSnippetsByUser(user.id);
  }, [user?.id, authLoading]);

  useEffect(() => {
    let list = snippets;
    if (language !== "All") list = list.filter((s) => s.language === language);
    if (search)
      list = list.filter((s) =>
        s.title.toLowerCase().includes(search.toLowerCase())
      );
    setFiltered(list);
  }, [search, language, snippets]);

  // ✅ Trạng thái UI
  if (loading) return <p className="text-center text-gray-500 mt-8">Loading snippets...</p>;
  if (!filtered?.length) return <p className="text-center text-gray-400 mt-8">No snippets found.</p>;

  return (
    <div>
      <SnippetToolbar
        search={search}
        setSearch={setSearch}
        language={language}
        setLanguage={setLanguage}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((snippet) => (
          <SnippetCard
            key={snippet.id}
            snippet={snippet}
            onUpdated={() => fetchSnippetsByUser(user!.id)}
          />
        ))}
      </div>
    </div>
  );
}
