import type { PublicUser, User } from "./users.model";
import { userRepository } from "./users.repository";

const toPublicUser = ({ password: _password, ...user }: User): PublicUser => user;

export const getAllUsers = async (): Promise<PublicUser[]> =>
  (await userRepository.findAll()).map(toPublicUser);

export const getUserById = async (id: string): Promise<PublicUser | null> => {
  const user = await userRepository.findById(id);
  return user ? toPublicUser(user) : null;
};
