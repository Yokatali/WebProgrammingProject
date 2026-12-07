import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
    },
    department: {
      type: String,
      trim: true,
      default: '',
    },
    internshipYear: {
      type: Number,
      min: 2000,
      max: 2100,
    },
    paid: {
      type: Boolean,
      default: false,
    },
    comment: {
      type: String,
      required: [true, 'Comment is required'],
      trim: true,
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ user: 1, company: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;