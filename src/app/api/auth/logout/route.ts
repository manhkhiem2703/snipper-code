import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ message: "Logged out" });
  res.cookies.set({
    name: "token",
    value: "",
    httpOnly: true,
    path: "/",
    expires: new Date(0), // xóa cookie
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res;
}
