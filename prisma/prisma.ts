import { PrismaClient } from "@prisma/client"
import { withAccelerate } from '@prisma/extension-accelerate'
 
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

const createPrismaClient = () => {
  const accelerateUrl = process.env.PRISMA_DATABASE_URL || process.env.DATABASE_URL
  
  if (!accelerateUrl) {
    console.warn('Warning: PRISMA_DATABASE_URL or DATABASE_URL environment variable is not set')
    return null as any
  }
  
  return new PrismaClient({
    accelerateUrl,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  }).$extends(withAccelerate())
}
 
export const prisma = globalForPrisma.prisma || createPrismaClient()
 
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma