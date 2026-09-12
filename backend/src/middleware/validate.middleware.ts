import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import type { ZodSchema } from "zod";

/**
 * Validates the selected request data against a provided Zod schema.
 * If validation succeeds for the body, it attaches the parsed data to req.body.
 * @param schema the Zod schema to validate against
 * @param target the request data to validate, defaulting to the body
 * @param status the HTTP status to return when validation fails
 */
export const validateRequest =
  (
    schema: ZodSchema,
    target: "body" | "params" | "query" = "body",
    status = 400,
  ) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      // Formats the errors in a tree structure for better readability
      const treeErrors = z.treeifyError(result.error);

      return res.status(status).json({
        success: false,
        message: "Validation failed",
        errors: treeErrors,
      });
    }

    // Express 5 query is a getter. Controllers parse query schemas for defaults/transforms.
    if (target === "body") req.body = result.data;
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
