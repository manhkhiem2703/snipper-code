// src/lib/jwt.ts
import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// Payload sẽ có ít nhất userId
export interface JwtPayload extends JWTPayload {
  userId: string;
}

// ---------------------------
// Tạo token JWT
// ---------------------------
export async function signJwt(payload: JwtPayload, expiresIn = "1h"): Promise<string> {
  const secret = new TextEncoder().encode(JWT_SECRET);

  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expiresIn)
    .sign(secret);

  return token;
}

// ---------------------------
// Lấy user từ cookie App Router
// ---------------------------
export async function getUserFromCookie(): Promise<JwtPayload | null> {
  try {
    const cookieStore = cookies();
    const token = (await cookieStore).get("token")?.value;
    if (!token) return null;

    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    return payload as JwtPayload;
  } catch (err) {
    console.error("JWT verify error:", err);
    return null;
  }
}
