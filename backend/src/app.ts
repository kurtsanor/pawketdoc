import "reflect-metadata"; // Must be the absolute first import in the application
import express, { Application } from "express";
import authRoutes from "./features/auth/auth.routes.js";
import documentRoutes from "./features/document/document.routes.js";
import recordRoutes from "./features/record/record.routes.js";
import userRoutes from "./features/user/user.routes.js";
import petRoutes from "./features/pet/pet.routes.js";
import appointmentRoutes from "./features/appointment/appointment.routes.js";
import analyticsRoutes from "./features/analytics/analytics.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import multer from "multer";
import sharingRoutes from "./features/sharing/sharing.routes.js";
import vetRoutes from "./features/veterinarian/vet.router.js";
import accessRoutes from "./features/access/access.routes.js";
import auditLogRoutes from "./features/audit-log/audit-log.routes.js";
import exportRoutes from "./features/export/export.routes.js";
import vaccineRoutes from "./features/vaccines/vaccine.routes.js";
import {
  apiRateLimiter,
  authRateLimiter,
} from "./middleware/rate-limit.middleware.js";

const app: Application = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Basic security hardening (no extra dependency needed)
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Cross-Origin-Resource-Policy": "same-site",
    "Cache-Control": "no-store",
  });
  if (process.env.NODE_ENV === "production") {
    res.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains",
    );
  }
  next();
});

// Standard middleware
app.set("trust proxy", 1);
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// Base health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api", apiRateLimiter);
app.use("/api/auth", authRateLimiter, authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/access", accessRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/shares", sharingRoutes);
app.use("/api/vets", vetRoutes);
app.use("/api/audit-logs", auditLogRoutes);
app.use("/api/exports", exportRoutes);
app.use("/api/vaccines", vaccineRoutes);

// Global error handler
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error(err);

    const statusCode =
      err instanceof multer.MulterError
        ? 400
        : typeof err.status === "number" &&
            err.status >= 400 &&
            err.status < 500
          ? err.status
          : 500;

    // Only expose messages for expected client errors.
    const message =
      statusCode < 500
        ? err.message || "Request failed"
        : "Internal Server Error";

    res.status(statusCode).json({ message });
  },
);

export default app;
