import { prisma } from '../prisma/prisma';
import sampleData from './sample-data';

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not set');
  }
  
  await prisma.user.deleteMany();
  await prisma.user.createMany({ data: sampleData.users });

  console.log('Database seeded successfully!');
  await prisma.$disconnect();
}

main();
