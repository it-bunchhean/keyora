import { prisma } from "../lib/prisma";

export const connectDatabase = async (): Promise<void> => {
    try {
        await prisma.$connect();
        console.log("PostgreSQL connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
    }
};
