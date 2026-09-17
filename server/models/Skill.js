import mongoose from 'mongoose';

const skillItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: Number, required: true, min: 1, max: 100 },
  tag: { type: String },
  isCore: { type: Boolean, default: false },
});

const skillCategorySchema = new mongoose.Schema(
  {
    category: { type: String, required: true, unique: true },
    iconName: { type: String, required: true },
    description: { type: String },
    order: { type: Number, default: 0 },
    items: [skillItemSchema],
  },
  { timestamps: true }
);

export const SkillCategory = mongoose.models.SkillCategory || mongoose.model('SkillCategory', skillCategorySchema);
