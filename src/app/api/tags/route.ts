import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/tags — list popular tags
export async function GET() {
  try {
    const tags = await prisma.tag.findMany({
      include: {
        _count: {
          select: { snippets: true },
        },
      },
      orderBy: {
        snippets: { _count: "desc" },
      },
    });

    const result = tags.map((tag : any)  => ({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      count: tag._count.snippets,
    }));

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("GET TAGS ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch tags", detail: (err as any).message },
      { status: 500 }
    );
  }
}
