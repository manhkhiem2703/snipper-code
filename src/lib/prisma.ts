// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

declare global {
  // tránh tạo nhiều instance khi hot reload trong dev
  var prisma: PrismaClient | undefined
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ['query', 'info', 'warn', 'error'], // bật log query giúp debug
  })

if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export default prisma
