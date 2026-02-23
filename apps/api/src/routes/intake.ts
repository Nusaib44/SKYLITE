import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler.js";
import { LeadModel } from "../models/Lead.js";
import { contactRateLimit } from "../middleware/rateLimit.js";

const IntakeSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(254),
  company: z.string().max(140).optional(),
  website: z.string().url().max(240).optional(),
  role: z.string().max(120).optional(),
  timeline: z.string().max(120).optional(),
  budget: z.string().max(120).optional(),
  goals: z.string().max(1000).optional(),
  services: z.array(z.string()).max(10).optional(),
  source: z.string().max(80).optional()
});

export const intakeRouter = Router();

intakeRouter.post(
  "/intake",
  contactRateLimit,
  asyncHandler(async (req, res) => {
    const parsed = IntakeSchema.parse(req.body);

    const lead = await LeadModel.create({
      ...parsed,
      status: "qualified",
      tags: ["intake-form", ...(parsed.services ?? [])],
      meta: {
        userAgent: req.get("user-agent") ?? undefined,
        ip: req.ip,
        referrer: req.get("referer") ?? undefined,
        landingPath: req.get("x-landing-path") ?? undefined
      }
    });

    // Placeholder for notification hook (connect to email/SaaS)
    // notifyLead(lead)

    res.status(201).json({ ok: true, leadId: String(lead._id) });
  })
);

