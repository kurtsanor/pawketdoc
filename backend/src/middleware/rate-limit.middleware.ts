import { rateLimit } from "express-rate-limit";

const DEFAULT_WINDOW_MS = 15 * 60 * 1000;
const DEFAULT_API_LIMIT = 1200;
const DEFAULT_AUTH_LIMIT = 20;

const getPositiveInteger = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const windowMs = getPositiveInteger(
  process.env.RATE_LIMIT_WINDOW_MS,
  DEFAULT_WINDOW_MS,
);

const createLimiter = (limit: number) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      message: "Too many requests. Please try again later.",
    },
  });

export const apiRateLimiter = createLimiter(
  getPositiveInteger(process.env.RATE_LIMIT_MAX_REQUESTS, DEFAULT_API_LIMIT),
);

export const authRateLimiter = createLimiter(
  getPositiveInteger(
    process.env.AUTH_RATE_LIMIT_MAX_REQUESTS,
    DEFAULT_AUTH_LIMIT,
  ),
);
