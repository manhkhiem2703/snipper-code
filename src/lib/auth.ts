// lib/auth.ts
import jwt from 'jsonwebtoken'
import { NextApiRequest } from 'next'
import { parse } from 'cookie'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'
const EXPIRES_IN = '1h'

export function signJwt(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: EXPIRES_IN })
}

export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch {
    return null
  }
}

export function getUserFromReq(req: NextApiRequest) {
  const cookieHeader = req.headers.cookie
  if (!cookieHeader) return null

  const cookies = parse(cookieHeader)
  const token = cookies.token
  if (!token) return null

  return verifyJwt(token)
}
