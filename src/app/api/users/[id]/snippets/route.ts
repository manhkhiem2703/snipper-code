// src/app/api/users/[id]/snippets/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> } // 👈 kiểu mới của Next 15
) {
  try {
    const { id } = await context.params; // 👈 Bắt buộc phải await

    if (!id) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    const snippets = await prisma.snippet.findMany({
      where: { userId: id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        tags: { include: { tag: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(snippets, { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching user snippets:", error);
    return NextResponse.json(
      { error: "Failed to fetch user snippets" },
      { status: 500 }
    );
  }
}
