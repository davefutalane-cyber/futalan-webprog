import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    content: {
      type: [String],
      required: true,
      validate: {
        validator: (paragraphs) => paragraphs.length > 0,
        message: 'Article content must have at least one paragraph.',
      },
    },
  },
  { timestamps: true }
);

articleSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model('Article', articleSchema);
