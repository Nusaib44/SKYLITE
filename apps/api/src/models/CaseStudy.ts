import { Schema, model, type InferSchemaType } from "mongoose";

const CaseStudySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String },
    industry: { type: String },
    services: { type: [String], default: [] },
    heroImage: { type: String },
    body: { type: String },
    publishedAt: { type: Date },
    isFeatured: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

export type CaseStudy = InferSchemaType<typeof CaseStudySchema>;
export const CaseStudyModel = model("CaseStudy", CaseStudySchema);

