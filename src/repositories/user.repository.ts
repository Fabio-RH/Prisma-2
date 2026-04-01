import type { User, UserRepository } from "../interfaces/user.interface.js";

class UserRepositoryPrisma implements UserRepository {
    async create(data: UserCreate): Promise<User> {


}

}