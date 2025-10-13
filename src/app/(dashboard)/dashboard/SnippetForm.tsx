"use client";

import React, { useEffect, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
import { ISnippet } from "@/types/snippet";
import { snippetService } from "@/services/snippetService";

interface Props {
  initialData?: ISnippet;
  onSuccess?: (snippet: ISnippet) => void;
  onCancel?: () => void;
}

const languageExtensions: Record<string, any> = {
  javascript: javascript(),
  typescript: javascript({ typescript: true }),
  python: python(),
  cpp: cpp(),
};

export const SnippetForm: React.FC<Props> = ({
  initialData,
  onSuccess,
  onCancel,
}) => {
  const [form, setForm] = useState({
  title: initialData?.title || "",
  code: initialData?.code || "",
  language: initialData?.language || "javascript",
  description: initialData?.description ,
  public: initialData?.public ?? true,
});


  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});




  useEffect(() => {
  if (initialData) {
    setForm({
      title: initialData.title,
      code: initialData.code,
      language: initialData.language,
      description: initialData.description,
      public: initialData.public ?? true,
    });
  }
}, [initialData]);

  const handleChange = (key: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const languageExtension = languageExtensions[form.language];

  // 🔹 Validate & Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset lỗi
    setErrors({});
    const newErrors: { [key: string]: string } = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.code.trim()) newErrors.code = "Code cannot be empty";
    if (!form.language.trim()) newErrors.language = "Select a language";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const url = initialData ? `/api/snippets/${initialData.id}` : "/api/snippets";
      const res = await fetch(url, {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save snippet");

      const newSnippet = await res.json();
      onSuccess?.(newSnippet);
    } catch (err) {
      console.error(err);
      alert("Failed to save snippet");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Run code
  const handleRunCode = async () => {
    setRunning(true);
    setOutput(null);
    try {
      const res = await snippetService.analyze({
        code: form.code,
        language: form.language,
      });
      setOutput(
        `⏱ Time: ${res.execTime}ms\n📊 Complexity: ${res.complexity || "N/A"}\n\n${res.output}`
      );
    } catch (err) {
      console.error(err);
      setOutput("❌ Failed to execute code");
    } finally {
      setRunning(false);
    }
  };

  return (
    <form className="bg-white rounded-xl shadow-md p-4 flex flex-col gap-4" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold">{initialData ? "Edit Snippet" : "Create Snippet"}</h2>

      {/* Title */}
      <div>
        <input
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Title"
          // className="w-full p-2 border rounded"
            className="w-full p-2 border rounded text-gray-900 bg-white"

        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
      </div>

      {/* Language */}
      <div>
        <select
          value={form.language}
          onChange={(e) => handleChange("language", e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option defaultValue='javascript' value="">Select language</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
        </select>
        {errors.language && <p className="text-red-500 text-sm mt-1">{errors.language}</p>}
      </div>

      {/* Code Editor */}
      <div>
        <CodeMirror
          value={form.code}
          height="250px"
          theme={vscodeDark}
          extensions={languageExtension ? [languageExtension] : []}
          onChange={(value) => handleChange("code", value)}
        />
        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
      </div>

      {/* Description */}
      <textarea
        value={form.description}
        onChange={(e) => handleChange("description", e.target.value)}
        placeholder="Description (optional)"
        className="w-full p-2 border text-gray-900 rounded"
      />

      {/* Public Checkbox */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.public}
          onChange={(e) => handleChange("public", e.target.checked)}
        />
        Public
      </label>

      {/* Buttons */}
      <div className="flex justify-between items-center gap-2">
        <button
          type="button"
          onClick={handleRunCode}
          disabled={running}
          className="px-4 py-2 bg-green-600 text-gray rounded hover:bg-green-700 disabled:opacity-50"
        >
          {running ? "Running..." : "Run Code"}
        </button>

        <div className="flex gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Output */}
      {output && (
        <pre className="bg-gray-900 text-white rounded-lg p-3 text-sm mt-3 whitespace-pre-wrap">
          {output}
        </pre>
      )}
    </form>
  );
};
