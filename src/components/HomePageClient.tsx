"use client";

import { useSnippets } from "@/hooks/useSnippets";
import { ISnippet } from "@/types/snippet";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function HomePageClient() {
  const [page, setPage] = useState(1);
  const { data: paginated, isLoading, error } = useSnippets(page);

  const totalPages = paginated?.meta?.lastPage || 1;

  if (isLoading) return <p className="text-center mt-8">Loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-8">Error: {error.message}</p>;

  return (
    <main className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">🧩 Code Snippets Library</h1>

      {paginated?.data.map((s: ISnippet & { user?: { name: string; email: string } }) => (
        <div key={s.id} className="mb-6 p-4 border rounded shadow-sm bg-gray-50">
          <h2 className="font-bold text-lg">{s.title}</h2>
          <p className="text-gray-500 text-sm mb-2">
            {s.language} — by {s.user?.name || s.user?.email}
          </p>
          <SyntaxHighlighter language={s.language.toLowerCase()} style={oneDark}>
            {s.code}
          </SyntaxHighlighter>
        </div>
      ))}

      {/* ✅ Pagination */}
      <div className="flex justify-between items-center mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 disabled:opacity-50"
        >
          ← Previous
        </button>

        <span className="text-gray-700">
          Page <strong>{page}</strong> / {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </main>
  );
}
  