// src/lib/jwt.ts
import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export interface JwtPayload extends JWTPayload {
  userId: string;
}

// Tạo token
export async function signJwt(payload: JwtPayload, expiresIn = "7d"): Promise<string> {
  const secret = new TextEncoder().encode(JWT_SECRET);
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expiresIn)
    .sign(secret);
}

// Lấy user từ cookie
export async function getUserFromCookie(): Promise<JwtPayload | null> {
  try {
    const cookieStore = await cookies(); 
    const token =  cookieStore.get("token")?.value;
    if (!token) return null;

    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload as JwtPayload;
  } catch (err) {
    console.error("JWT verify error:", err);
    return null;
  }
}
