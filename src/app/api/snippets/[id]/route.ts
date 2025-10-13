// src/app/api/snippets/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookie } from "@/lib/jwt";

// ==========================
// GET /api/snippets/[id]
// ==========================
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: "Missing snippet id" }, { status: 400 });
    }

    const snippet = await prisma.snippet.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        tags: { include: { tag: true } },
      },
    });

    if (!snippet) {
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });
    }

    return NextResponse.json(snippet, { status: 200 });
  } catch (err) {
    console.error("❌ GET SNIPPET DETAIL ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch snippet", detail: (err as any).message },
      { status: 500 }
    );
  }
}

// ==========================
// PUT /api/snippets/[id]
// ==========================
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const user = await getUserFromCookie();
    if (!user?.userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { title, code, language, description, tags } = await req.json();

    const snippet = await prisma.snippet.findUnique({ where: { id } });
    if (!snippet)
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });

    if (snippet.userId !== user.userId)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const updated = await prisma.snippet.update({
      where: { id },
      data: {
        title,
        code,
        language,
        description,
        tags: {
          deleteMany: {}, // Xóa tag cũ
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
      include: { tags: { include: { tag: true } } },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (err) {
    console.error("❌ UPDATE SNIPPET ERROR:", err);
    return NextResponse.json(
      { error: "Failed to update snippet", detail: (err as any).message },
      { status: 500 }
    );
  }
}

// ==========================
// DELETE /api/snippets/[id]
// ==========================
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromCookie();
    if (!user?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const snippetId = params.id;

    const snippet = await prisma.snippet.findUnique({ where: { id: snippetId } });
    if (!snippet)
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });

    if (snippet.userId !== user.userId)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    // Xóa các liên kết tags trước
    await prisma.snippetTag.deleteMany({ where: { snippetId } });

    // Xóa snippet
    await prisma.snippet.delete({ where: { id: snippetId } });

    return NextResponse.json({ success: true, message: "Snippet deleted" }, { status: 200 });
  } catch (err) {
    console.error("❌ DELETE SNIPPET ERROR:", err);
    return NextResponse.json(
      { error: "Failed to delete snippet", detail: (err as any).message },
      { status: 500 }
    );
  }
}
