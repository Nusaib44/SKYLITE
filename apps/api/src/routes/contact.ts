import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler.js";
import { LeadModel } from "../models/Lead.js";
import { contactRateLimit } from "../middleware/rateLimit.js";

export const contactRouter = Router();

const ContactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(254),
  company: z.string().max(140).optional(),
  message: z.string().min(10).max(4000),
  source: z.string().max(80).optional()
});

contactRouter.post(
  "/contact",
  contactRateLimit,
  asyncHandler(async (req, res) => {
    const parsed = ContactSchema.parse(req.body);
    const lead = await LeadModel.create({
      ...parsed,
      meta: {
        userAgent: req.get("user-agent") ?? undefined,
        ip: req.ip,
        referrer: req.get("referer") ?? undefined,
        landingPath: req.get("x-landing-path") ?? undefined
      }
    });

    res.status(201).json({ ok: true, leadId: String(lead._id) });
  })
);

