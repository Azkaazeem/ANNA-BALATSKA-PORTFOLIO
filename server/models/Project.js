const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    badge: { type: String, required: true },
    category: { type: String, required: true },
    featured: { type: Boolean, default: false },
    metric: { type: String, required: true },
    image: { type: String, default: null },
    miniStats: {
      headline: String,
      label: String,
      bars: [Number]
    },
    description: { type: String, required: true },
    highlights: [String],
    stack: [String],
    liveUrl: String,
    liveLabel: String,
    githubUrl: String,
    kaggleUrl: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
