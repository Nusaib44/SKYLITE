import { Schema, model, type InferSchemaType } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    company: { type: String, trim: true },
    message: { type: String, trim: true },
    source: { type: String, trim: true, default: "website" },
    status: {
      type: String,
      enum: ["new", "qualified", "disqualified", "contacted", "won", "lost"],
      default: "new",
      index: true
    },
    tags: { type: [String], default: [] },
    meta: {
      userAgent: { type: String },
      ip: { type: String },
      referrer: { type: String },
      landingPath: { type: String }
    }
  },
  { timestamps: true }
);

export type Lead = InferSchemaType<typeof LeadSchema>;
export const LeadModel = model("Lead", LeadSchema);

