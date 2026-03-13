import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import analysisRoutes from "./routes/analysis.js";

const app = express();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/analysis", analysisRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found." });
});

async function startServer() {
  try {
    await mongoose.connect(env.mongoUri);
    console.log("MongoDB connected.");
  } catch (error) {
    console.warn("MongoDB unavailable. Running with in-memory fallback store.");
    console.warn("MongoDB error:", error?.message || error);
  }

  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

startServer();
