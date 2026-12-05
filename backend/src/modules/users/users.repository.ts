import type { Prisma, User } from "@prisma/client";
import { prisma } from "../../lib/prisma";

export const userRepository = {
  findAll: (): Promise<User[]> => prisma.user.findMany(),
  findById: (id: string): Promise<User | null> => prisma.user.findUnique({ where: { id } }),
  findByEmail: (email: string): Promise<User | null> => prisma.user.findUnique({ where: { email } }),
  create: (data: Prisma.UserCreateInput): Promise<User> => prisma.user.create({ data }),
};
