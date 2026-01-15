import { PrismaClient } from "../app/generated/client"
 
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

const createPrismaClient = () => {
  const accelerateUrl = process.env.PRISMA_DATABASE_URL
  
  if (!accelerateUrl) {
    throw new Error('PRISMA_DATABASE_URL environment variable is not set')
  }
  
  return new PrismaClient({
    accelerateUrl,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })
}
 
export const prisma = globalForPrisma.prisma || createPrismaClient()
 
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma