import "reflect-metadata"; // Must be the absolute first import in the application
import express, { Application } from "express";
import authRoutes from "./features/auth/auth.routes.js";
import userRoutes from "./features/user/user.routes.js";

const app: Application = express();

// Standard middleware
app.use(express.json());

// Base health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

export default app;
