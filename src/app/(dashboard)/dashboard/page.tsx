"use client"
import SnippetList from "./SnippetList";
import { SnippetForm } from "./SnippetForm";

export default function DashboardPage() {
  return (
    <main className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold">Your Snippets</h1>
      </div>

      {/* Form tạo snippet mới */}
      <div className="mb-6">
        <SnippetForm onSuccess={() => window.location.reload()} />
      </div>

      {/* Danh sách snippet */}
      <SnippetList />
    </main>
  );
}
