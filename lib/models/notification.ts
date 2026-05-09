import mongoose, { Schema, Document, Types } from "mongoose";

export interface INotification extends Document {
  _id: Types.ObjectId;
  userId: string;
  complaintId: string;
  title: string;
  message: string;
  type: "complaint-update" | "resolution-status" | "emergency" | "other";
  channels: {
    email?: boolean;
    sms?: boolean;
    inApp: boolean;
  };
  read: boolean;
  sentAt: Date;
  createdAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: {
      type: String,
      required: [true, "Please provide user ID"],
    },
    complaintId: {
      type: String,
      required: false,
    },
    title: {
      type: String,
      required: [true, "Please provide notification title"],
    },
    message: {
      type: String,
      required: [true, "Please provide notification message"],
    },
    type: {
      type: String,
      enum: ["complaint-update", "resolution-status", "emergency", "other"],
      default: "other",
    },
    channels: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      inApp: { type: Boolean, default: true },
    },
    read: {
      type: Boolean,
      default: false,
    },
    sentAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const Notification =
  mongoose.models.Notification || mongoose.model<INotification>("Notification", notificationSchema);
