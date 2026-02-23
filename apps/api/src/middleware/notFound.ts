import type { RequestHandler } from "express";
import { HttpError } from "../lib/httpError.js";

export const notFound: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, `Not Found: ${req.method} ${req.path}`));
};

