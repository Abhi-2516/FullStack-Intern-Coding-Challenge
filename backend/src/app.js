import cors from "cors";
import express from "express";
import helmet from "helmet";
import hpp from "hpp";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";
import { apiLimiter, sanitizeInput } from "./middlewares/security.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import ratingRoutes from "./routes/rating.routes.js";
import storeRoutes from "./routes/store.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientUrl }));
app.use(apiLimiter);
app.use(express.json());
app.use(hpp());
app.use(sanitizeInput);
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ success: true, message: "OK" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
