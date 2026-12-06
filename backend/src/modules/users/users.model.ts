import type { User } from "../../generated/prisma/client";

export type { User };
export type UserRole = User["role"];

export interface CreateUserDto {
    username: string;
    email: string;
    password: string;
}
export type PublicUser = Omit<User, "password">;

