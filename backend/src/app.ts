import "reflect-metadata"; // Must be the absolute first import in the application
import express, { Application } from "express";

const app: Application = express();

// Standard middleware
app.use(express.json());

// Base health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;
