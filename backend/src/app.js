import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.js";
import applicationRoutes from "./routes/applications.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5174" }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "ApplyTrack API" }));
app.use(notFound);
app.use(errorHandler);

export default app;
