import mongoose from 'mongoose';

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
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
      default: 'Flutter',
    },
    tags: [{ type: String }],
    coverImage: { type: String },
    source: { type: String, default: 'Abdulla Rauf Engineering' },
    sourceUrl: { type: String },
    readTime: { type: String, default: '5 min read' },
    publishedAt: { type: Date, default: Date.now },
    aiGenerated: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
  },
  { timestamps: true }
);

export const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', blogPostSchema);
// Alias for backwards compatibility
export const Blog = BlogPost;
