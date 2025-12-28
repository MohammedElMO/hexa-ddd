import {User} from "../entities/user.entity";

export interface UserRepository {
    save(user: User): Promise<void>;
    // findByEmail(email: string): Promise<User | null>;
}

// Define a token for Dependency Injection
export const USER_REPOSITORY = 'USER_REPOSITORY';