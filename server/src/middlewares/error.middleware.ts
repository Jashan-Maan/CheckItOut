import type { ErrorRequestHandler, RequestHandler } from "express";

type AppError = Error & { statusCode?: number };

export const notFound: RequestHandler = (req, _res, next) => {
  const error: AppError = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`,
  );
  error.statusCode = 404;
  next(error);
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const statusCode =
    err instanceof Error &&
    "statusCode" in err &&
    typeof err.statusCode === "number"
      ? err.statusCode
      : 500;

  const message =
    err instanceof Error && err.message
      ? err.message
      : "Internal server error";

  if (statusCode === 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
