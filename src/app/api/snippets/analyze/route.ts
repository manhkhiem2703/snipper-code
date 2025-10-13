// src/app/api/snippets/analyze/route.ts
export const runtime = "nodejs";

import { exec } from "child_process";
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { analyzeComplexity } from "@/lib/complexityAnalyzer";

export async function POST(req: Request) {
  try {
    const { code, language } = await req.json();

    // 🗂️ Tạo thư mục tạm
    const id = uuidv4();
    const tempDir = path.join("/tmp", "snippets");
    await fs.mkdir(tempDir, { recursive: true });

    let filePath = "";
    let command = "";

    switch (language.toLowerCase()) {
      case "javascript":
      case "js":
        filePath = path.join(tempDir, `${id}.js`);
        command = `node ${filePath}`;
        break;
      case "python":
      case "py":
        filePath = path.join(tempDir, `${id}.py`);
        command = `python3 ${filePath}`;
        break;
      case "cpp":
      case "c++":
        filePath = path.join(tempDir, `${id}.cpp`);
        command = `g++ ${filePath} -o ${tempDir}/${id} && ${tempDir}/${id}`;
        break;
      default:
        return NextResponse.json(
          { error: "Unsupported language" },
          { status: 400 }
        );
    }

    // ✍️ Ghi code vào file
    await fs.writeFile(filePath, code, "utf8");

    // ⏱️ Đo thời gian thực thi
    const start = performance.now();

    return await new Promise((resolve) => {
      exec(command, { timeout: 5000 }, async (error, stdout, stderr) => {
        const execTime = performance.now() - start;
        const complexity = analyzeComplexity(code, language);

        // 🔥 Xóa file sau khi chạy xong
        await fs.unlink(filePath).catch(() => {});

        if (error) {
          return resolve(
            NextResponse.json(
              {
                error: stderr || error.message,
                execTime: Math.round(execTime),
                complexity,
              },
              { status: 400 }
            )
          );
        }

        return resolve(
          NextResponse.json({
            output: stdout || "✅ Executed successfully, but no output",
            execTime: Math.round(execTime),
            complexity,
          })
        );
      });
    });
  } catch (error: any) {
    console.error("RUN CODE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
