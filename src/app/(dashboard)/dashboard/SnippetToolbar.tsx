"use client";
import React from "react";

interface Props {
  search: string;
  setSearch: (v: string) => void;
  language: string;
  setLanguage: (v: string) => void;
}

export const SnippetToolbar: React.FC<Props> = ({
  search,
  setSearch,
  language,
  setLanguage,
}) => {
  const languages = ["All", "JavaScript", "TypeScript", "Python", "C++", "Java"];

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search snippet..."
        className="flex-1 border rounded-lg p-2 text-sm focus:outline-none focus:ring focus:ring-blue-300"
      />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="border rounded-lg p-2 text-sm"
      >
        {languages.map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>
    </div>
  );
};
