import mongoose, { Schema, Document, Types } from "mongoose";

export interface IEmergency extends Document {
  _id: Types.ObjectId;
  userId: string;
  type: "harassment" | "medical" | "safety" | "other";
  description: string;
  location?: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "reported" | "acknowledged" | "resolved";
  contactedStaff?: string;
  createdAt: Date;
  updatedAt: Date;
}

const emergencySchema = new Schema<IEmergency>(
  {
    userId: {
      type: String,
      required: [true, "Please provide user ID"],
    },
    type: {
      type: String,
      enum: ["harassment", "medical", "safety", "other"],
      required: [true, "Please specify emergency type"],
    },
    description: {
      type: String,
      required: [true, "Please provide description"],
      maxlength: [500, "Description cannot be more than 500 characters"],
    },
    location: {
      type: String,
      trim: true,
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "high",
    },
    status: {
      type: String,
      enum: ["reported", "acknowledged", "resolved"],
      default: "reported",
    },
    contactedStaff: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Emergency =
  mongoose.models.Emergency || mongoose.model<IEmergency>("Emergency", emergencySchema);
