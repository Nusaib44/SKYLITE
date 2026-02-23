import type { ErrorRequestHandler } from "express";
import { z } from "zod";
import { HttpError } from "../lib/httpError.js";

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const requestId = req.requestId;

  if (err instanceof z.ZodError) {
    return res.status(400).json({
      error: { message: "Invalid request", code: "VALIDATION_ERROR", details: err.flatten() },
      requestId
    });
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({
      error: { message: err.message, code: err.code, details: err.details },
      requestId
    });
  }

  const isProd = process.env.NODE_ENV === "production";
  // eslint-disable-next-line no-console
  console.error({ err, requestId });
  return res.status(500).json({
    error: { message: isProd ? "Internal Server Error" : String(err?.message ?? err) },
    requestId
  });
};

