import type { User, UserCreate, UserRepository } from "../interfaces/user.interface.js";
import { prisma } from '../database/prisma-client.js';

export class UserRepositoryPrisma implements UserRepository {

    async create(data: UserCreate): Promise<User> {
        const result = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
            },
        });
        return result;
    }

    async findbyEmail(email: string): Promise<User | null> {
        const result = await prisma.user.findUnique({
            where: {
                email,
            },
        });
        return result || null;
    }

 
}