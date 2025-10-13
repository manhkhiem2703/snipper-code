"use client";
import React, { useState } from "react";
import { ISnippet } from "@/types/snippet";
import { SnippetForm } from "./SnippetForm";

interface Props {
  snippet: ISnippet;
  onUpdated: () => void;
}

export const SnippetCard: React.FC<Props> = ({ snippet, onUpdated }) => {
  const [editing, setEditing] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Delete this snippet?")) return;
    await fetch(`/api/snippets/${snippet.id}`, { method: "DELETE" });
    onUpdated();
  };

  if (editing)
    return (
      <SnippetForm
        initialData={snippet}
        onSuccess={() => {
          setEditing(false);
          onUpdated();
        }}
        onCancel={() => setEditing(false)}
      />
    );

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between">
    
      <div>
        <h3 className="text-lg font-semibold mb-1"><b>Title:</b> {snippet.title}</h3>
        <p className="text-sm text-gray-500 mb-2"><b>Language: </b>{snippet.language}</p>
        {snippet.description && <p className="text-sm mb-3">  <b>Description: </b>{snippet.description}</p>}
        <pre className="bg-gray-100 rounded-md p-2 text-xs overflow-auto mb-3">
          <code>{snippet.code}</code>
        </pre>
      </div>

      <div className="flex justify-between text-sm text-gray-500">
        <span>{new Date(snippet.createdAt).toLocaleDateString()}</span>
        <div className="flex gap-3">
          <button
            onClick={() => setEditing(true)}
            className="text-blue-600 hover:text-blue-800"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
