export interface CreateUserDto {
    email: string;
    password?: string; // Optional for now
    name: string;
}

export interface UserResponse {
    id: string;
    email: string;
    name: string;
}