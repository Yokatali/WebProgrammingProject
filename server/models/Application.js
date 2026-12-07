import mongoose from 'mongoose';

export const STATUSES = ['Planned', 'Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company is required'],
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
      maxlength: 100,
    },
    appliedAt: {
      type: Date,
    },
    deadline: {
      type: Date,
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: 'Status is not valid',
      },
      default: 'Planned',
    },
    postingUrl: {
      type: String,
      trim: true,
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
  },
  { timestamps: true }
);

applicationSchema.index({ user: 1, deadline: 1 });

const Application = mongoose.model('Application', applicationSchema);

export default Application;