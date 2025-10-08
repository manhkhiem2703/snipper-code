import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookie } from "@/lib/jwt";
import { estimateComplexity } from "@/lib/complexityAnalyzer";



export async function GET() {
  try {
    const snippets = await prisma.snippet.findMany({
      where: { public: true }, // chỉ public snippets
      include: {
        user: { select: { id: true, name: true } },
        tags: { include: { tag: true } }, // join table -> tag
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(snippets, { status: 200 });
  } catch (err) {
    console.error("GET ALL SNIPPETS ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch snippets", detail: (err as any).message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    // Lấy user từ cookie
    const user = await getUserFromCookie();
    if (!user?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, code, language, topic, tags } = await req.json();

    if (!title || !code || !language) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Ước lượng complexity
    const complexity = estimateComplexity(code);

    // Tạo snippet
    const snippet = await prisma.snippet.create({
      data: {
        title,
        code,
        language,
        complexity,
        description: topic,
        user: { connect: { id: user.userId } }, // connect relation user
        tags: {
          create: tags?.map((name: string) => ({
            tag: {
              connectOrCreate: {
                where: { name },
                create: { name, slug: name.toLowerCase().replace(/\s+/g, "-") },
              },
            },
          })),
        },
      },
      include: { tags: { include: { tag: true } }, user: true },
    });

    return NextResponse.json(snippet, { status: 201 });
  } catch (err) {
    console.error("CREATE SNIPPET ERROR:", err);
    return NextResponse.json(
      { error: "Failed to create snippet", detail: (err as any).message },
      { status: 500 }
    );
  }
}
