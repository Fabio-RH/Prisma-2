import {PrismaClient} from '@prisma/client';

//o código do databse será referenciado via const prisma
export const prisma = new PrismaClient();