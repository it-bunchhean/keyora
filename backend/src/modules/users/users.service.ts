import bcrypt from "bcrypt";
import type { CreateUserDto, PublicUser, User } from "./users.model";
import { userRepository } from "./users.repository";

const toPublicUser = ({ password: _password, ...user }: User): PublicUser => user;

export const getAllUsers = async (): Promise<PublicUser[]> =>
  (await userRepository.findAll()).map(toPublicUser);

export const getUserById = async (id: string): Promise<PublicUser | null> => {
  const user = await userRepository.findById(id);
  return user ? toPublicUser(user) : null;
};

export const registerUser = async (data: CreateUserDto): Promise<PublicUser> => {
  const existingUser = await userRepository.findByEmail(data.email);
  if (existingUser) {
    const error = new Error("Email already exists");
    Object.assign(error, { statusCode: 409 });
    throw error;
  }

  const password = await bcrypt.hash(data.password, 12);
  const user = await userRepository.create({ ...data, password });
  return toPublicUser(user);
};
