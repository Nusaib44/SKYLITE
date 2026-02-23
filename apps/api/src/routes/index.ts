import { Router } from "express";
import { healthRouter } from "./health.js";
import { contactRouter } from "./contact.js";
import { intakeRouter } from "./intake.js";

export const apiRouter = Router();

apiRouter.use(healthRouter);
apiRouter.use(contactRouter);
apiRouter.use(intakeRouter);
