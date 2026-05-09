import mongoose, { Schema, Document, Types } from "mongoose";

export interface IFeedback extends Document {
  _id: Types.ObjectId;
  complaintId: string;
  userId: string;
  rating: number; // 1-5 stars
  comment: string;
  wouldRecommend: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const feedbackSchema = new Schema<IFeedback>(
  {
    complaintId: {
      type: String,
      required: [true, "Please provide complaint ID"],
    },
    userId: {
      type: String,
      required: [true, "Please provide user ID"],
    },
    rating: {
      type: Number,
      required: [true, "Please provide a rating"],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      maxlength: [500, "Comment cannot be more than 500 characters"],
    },
    wouldRecommend: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Feedback =
  mongoose.models.Feedback || mongoose.model<IFeedback>("Feedback", feedbackSchema);
