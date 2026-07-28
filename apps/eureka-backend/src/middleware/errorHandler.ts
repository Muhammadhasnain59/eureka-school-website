import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  status?: number;
  publicMessage?: string;
}

// Must be registered AFTER all routes — Express identifies error handlers
// by their four-argument signature.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: AppError, req: Request, res: Response, next: NextFunction) {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.publicMessage || "Something went wrong. Please try again.",
  });
}
