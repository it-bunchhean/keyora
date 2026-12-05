export type UserRole = "ADMIN" | "CUSTOMER";

export interface User {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    password: string;
    created_at: Date;
    updated_at: Date;
}

export interface CreateUserDto {
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    password: string;
}
export interface PublicUser {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  created_at: Date;
}

