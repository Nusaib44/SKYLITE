import { Schema, model, type InferSchemaType } from "mongoose";

const InsightSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String },
    body: { type: String },
    tags: { type: [String], default: [] },
    publishedAt: { type: Date }
  },
  { timestamps: true }
);

export type Insight = InferSchemaType<typeof InsightSchema>;
export const InsightModel = model("Insight", InsightSchema);

