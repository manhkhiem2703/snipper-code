// src/app/api/snippets/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookie } from "@/lib/jwt";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const language = url.searchParams.get("language") || undefined;

    const skip = (page - 1) * limit;

    const where: any = { public: true };
    if (language) where.language = language;

    const [total, snippets] = await Promise.all([
      prisma.snippet.count({ where }),
      prisma.snippet.findMany({
        where,
        include: {
          user: { select: { id: true, name: true } },
          tags: { include: { tag: true } },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      data: snippets,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("GET SNIPPETS ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch snippets", detail: (err as any).message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUserFromCookie();
    if (!user?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, code, language, description, tags, public: isPublic } = await req.json();

    if (!title || !code || !language) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const snippet = await prisma.snippet.create({
      data: {
        title,
        code,
        language,
        description,
        public: isPublic ?? true,
        user: { connect: { id: user.userId } },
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
      include: { tags: { include: { tag: true } }, user: { select: { id: true, name: true } } },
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
