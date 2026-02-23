import { Schema, model, type InferSchemaType } from "mongoose";

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: { type: String },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true }
  },
  { timestamps: true }
);

export type Service = InferSchemaType<typeof ServiceSchema>;
export const ServiceModel = model("Service", ServiceSchema);

