import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import type { ZodSchema } from "zod";

/**
 * Validates the request body against a provided Zod schema.
 * If validation fails, it responds with a 400 status and the validation errors.
 * If validation succeeds, it attaches the validated data to req.body and calls next().
 * @param schema the Zod schema to validate against
 */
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
    // Merge flat text fields (req.body) with uploaded files array (req.files)
    const combinedData = {
      ...req.body,
      files: req.files,
    };

    // Validate the unified structure against the Zod intersection schema
    const result = schema.safeParse(combinedData);

    if (!result.success) {
      // Use tree formatting for clear field errors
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
