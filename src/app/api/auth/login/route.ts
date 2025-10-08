// src/app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signJwt } from "@/lib/jwt";

export async function POST(req: Request) {
  try {
    // Lấy email/password từ body JSON
    const { email, password } = await req.json();

    // Kiểm tra trường hợp thiếu field
    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    // Tìm user theo email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid login" },
        { status: 401 }
      );
    }

    // So sánh password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid login" },
        { status: 401 }
      );
    }

    // Tạo JWT token
    const token = await signJwt({ userId: user.id });

    // Tạo response JSON + set cookie HttpOnly
    const res = NextResponse.json(
      { id: user.id, email: user.email, name: user.name },
      { status: 200 }
    );

    res.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60, // 1 giờ
      sameSite: "lax",
    });

    return res;
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return NextResponse.json(
      { error: "Login failed" },
      { status: 500 }
    );
  }
}
