// import "dotenv/config";
// import { Pool } from "pg";
// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "../generated/prisma/client";

// const connectionString = process.env.DATABASE_URL;

// const pool = new Pool({
//   connectionString,
//   max: 5,                     // Limit connection pool to 5
//   idleTimeoutMillis: 10000,   // Close idle connections after 10s
//   connectionTimeoutMillis: 5000,
// });

// const adapter = new PrismaPg(pool);

// // Prevent multiple instances during hot-reload / watch mode
// const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// export const prisma =
//   globalForPrisma.prisma ??
//   new PrismaClient({
//     adapter,
//   });

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

// export async function main() {
//   const user = await prisma.user.deleteMany()
//   console.log(user);
// }