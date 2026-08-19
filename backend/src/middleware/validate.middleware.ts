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

/**
 * Specialized validator for flat multipart/form-data requests.
 * Perfect for flat FormData key-value structures.
 */
export const validateMultipartRequest =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    // Merge your flat text fields (req.body) with your uploaded files array (req.files)
    const combinedData = {
      ...req.body,
      files: req.files,
    };

    // Validate the unified structure against your Zod intersection schema
    const result = schema.safeParse(combinedData);

    if (!result.success) {
      // Use your framework's tree formatting for clear field errors
      const treeErrors = z.treeifyError(result.error);

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: treeErrors,
      });
    }

    // Strip out 'files' to keep req.body clean for your DB creation steps,
    // leaving files available on req.files for storage uploads.
    const { files, ...cleanBody } = result.data as any;
    req.body = cleanBody;

    next();
  };
