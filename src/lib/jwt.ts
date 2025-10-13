import { cookies } from "next/headers";
import { jwtVerify, JWTPayload } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export interface JwtPayload extends JWTPayload {
  userId: string;
}

export async function getUserFromCookie(): Promise<JwtPayload | null> {
  try {
    const cookieStore = await cookies(); // await ở đây để resolve Promise
    const token = cookieStore.get("token")?.value;
    if (!token) return null;

    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    return payload as JwtPayload;
  } catch (err) {
    console.error("JWT verify error:", err);
    return null;
  }
}
