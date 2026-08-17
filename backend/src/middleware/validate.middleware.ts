import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import type { ZodSchema } from "zod";

export const validateRequest =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // Formats the errors in a tree structure for better readability
      const treeErrors = z.treeifyError(result.error);

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: treeErrors,
      });
    }

    req.body = result.data;
    next();
  };
