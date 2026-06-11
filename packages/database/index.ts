import { PrismaClient } from './prisma/generated/client'

// Previene múltiples instancias en desarrollo debido al hot reloading
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Re-exportamos todo (tipos, enums, etc.) por si la app los necesita
export * from './prisma/generated/client'