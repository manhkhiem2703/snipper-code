import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { signJwt } from '@/lib/auth'

export async function POST(req: Request) {
  const { email, password, name } = await req.json()

  if (!email || !password)
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing)
    return NextResponse.json({ error: 'Email already exists' }, { status: 400 })

  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({ data: { email, password: hashed, name } })

  const token = signJwt({ sub: user.id })

  const res = NextResponse.json({ id: user.id, email: user.email })
  res.cookies.set('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 3600,
  })

  return res
}
