// src/app/api/tags/[slug]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    if (!slug) {
      return NextResponse.json({ error: "Missing tag slug" }, { status: 400 });
    }

    const tag = await prisma.tag.findUnique({
      where: { slug },
      include: {
        snippets: {
          include: {
            snippet: {
              include: {
                user: { select: { id: true, name: true } },
                tags: { include: { tag: true } },
              },
            },
          },
        },
      },
    });

    if (!tag) {
      return NextResponse.json({ error: "Tag not found" }, { status: 404 });
    }

    const snippets = tag.snippets.map((st : any) => st.snippet);

    return NextResponse.json({ tag: tag.name, snippets }, { status: 200 });
  } catch (err) {
    console.error("GET SNIPPETS BY TAG ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch snippets by tag", detail: (err as any).message },
      { status: 500 }
    );
  }
}
