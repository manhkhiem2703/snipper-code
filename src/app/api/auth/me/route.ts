import prisma from '@/lib/prisma'
import { verifyJwt } from '@/lib/auth'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  const cookieStore = cookies()
  const token = (await cookieStore).get('token')?.value

  if (!token)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const decoded = verifyJwt(token) as { sub?: string }
  if (!decoded?.sub)
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

  const user = await prisma.user.findUnique({
    where: { id: decoded.sub },
    select: { id: true, email: true, name: true, createdAt: true },
  })

  if (!user)
    return NextResponse.json({ error: 'User not found' }, { status: 404 })

  return NextResponse.json(user)
}
