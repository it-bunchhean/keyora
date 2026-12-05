import type { Request, Response } from "express";
import { z } from "zod";
import { getAllUsers, getUserById, registerUser } from "./users.service";

const registerSchema = z.object({
  first_name: z.string().trim().min(1),
  last_name: z.string().trim().min(1),
  username: z.string().trim().min(3),
  email: z.email(),
  password: z.string().min(8),
});

export const getUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    res.status(200).json({ data: await getAllUsers() });
  } catch {
    res.status(500).json({ error: "Failed to retrieve users" });
  }
};

export const getUser = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.status(200).json({ data: user });
  } catch {
    res.status(500).json({ error: "Failed to retrieve user" });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid user data" });
    return;
  }

  try {
    res.status(201).json({ data: await registerUser(parsed.data) });
  } catch (error) {
    if (error instanceof Error && "statusCode" in error) {
      res.status(Number(error.statusCode)).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: "Failed to create user" });
  }
};
