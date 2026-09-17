import mongoose from 'mongoose';

const techUpdateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    source: { type: String, required: true },
    sourceUrl: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Flutter',
        'Dart',
        'React',
        'MERN',
        'Node.js',
        'MongoDB',
        'Firebase',
        'AI',
        'Gemini',
        'OpenAI',
        'IoT',
        'Mobile Development',
        'Cloud',
        'DevOps',
        'Cybersecurity',
        'Other',
      ],
      default: 'AI',
    },
    summary: { type: String, required: true },
    keyTakeaways: [{ type: String }],
    tags: [{ type: String }],
    publishedAt: { type: Date, default: Date.now },
    aiGenerated: { type: Boolean, default: true },
    approved: { type: Boolean, default: true },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
    engineerVerdict: { type: String },
  },
  { timestamps: true }
);

export const TechUpdate = mongoose.models.TechUpdate || mongoose.model('TechUpdate', techUpdateSchema);
