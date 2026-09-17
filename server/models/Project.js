import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    clientOrCompany: { type: String, required: true },
    role: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, required: true },
    overview: { type: String, required: true },
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
        detail: { type: String },
      },
    ],
    techStack: [{ type: String }],
    protocols: [{ type: String }],
    architecturePoints: [{ type: String }],
    challenges: [
      {
        problem: { type: String },
        solution: { type: String },
        impact: { type: String },
      },
    ],
    links: {
      playStore: { type: String },
      appStore: { type: String },
      github: { type: String },
      liveUrl: { type: String },
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    badge: { type: String },
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
