const mongoose = require('mongoose');
const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    price: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      trim: true,
    },
    thumbnail: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);
const Course = mongoose.model('Course', courseSchema);
module.exports = Course;