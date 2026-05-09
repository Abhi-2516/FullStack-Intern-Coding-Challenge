import app from "./app.js";
import { prisma } from "./config/prisma.js";
import { env } from "./config/env.js";

const start = async () => {
  try {
    await prisma.$connect();
    app.listen(env.port, () => {
      console.log(`Backend running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

start();
