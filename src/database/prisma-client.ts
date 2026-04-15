import { PrismaClient } from "@prisma/client";
import "dotenv/config";

export const prisma = new PrismaClient();
//o código do databse será referenciado via const prisma