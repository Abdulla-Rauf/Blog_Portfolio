import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String, required: true },
    period: { type: String, required: true },
    isCurrent: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    summary: { type: String },
    bullets: [{ type: String }],
    techStack: [{ type: String }],
    metrics: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
  },
  { timestamps: true }
);

export const Experience = mongoose.models.Experience || mongoose.model('Experience', experienceSchema);
