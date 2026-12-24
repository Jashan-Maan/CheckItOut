import type { ErrorRequestHandler, RequestHandler } from "express";
import { ApiError } from "../utils/ApiError.js";



export const notFound: RequestHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method}${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const error =
    err instanceof ApiError ? err : new ApiError(500, "Internal server error");

  if (!(err instanceof ApiError)) {
    console.error(err);
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
  });
};
