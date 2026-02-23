import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { apiRateLimit } from "./middleware/rateLimit.js";
import { requestId } from "./middleware/requestId.js";
import { apiRouter } from "./routes/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp(opts: { corsOrigin?: string }) {
  const app = express();

  app.disable("x-powered-by");
  app.use(requestId);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" }
    })
  );
  app.use(compression());
  app.use(
    cors({
      origin: opts.corsOrigin?.split(",").map((s) => s.trim()) ?? false,
      credentials: true
    })
  );
  app.use(express.json({ limit: "200kb" }));
  app.use(apiRateLimit);

  app.use("/api", apiRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
