import mongoose, { Schema, Document, Types } from "mongoose";

export interface IComplaint extends Document {
  _id: Types.ObjectId;
  title: string;
  description: string;
  category: string;
  studentId: string;
  studentName?: string;
  studentEmail?: string;
  userId: string;
  location?: string; // For heatmap visualization
  department?: string; // For heatmap categorization
  status: "open" | "pending" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  attachment?: {
    filename: string;
    size: number;
    mimeType: string;
  };
  resolutionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const attachmentSchema = new Schema(
  {
    filename: String,
    size: Number,
    mimeType: String,
  },
  { _id: false }
);

const complaintSchema = new Schema<IComplaint>(
  {
    title: {
      type: String,
      required: [true, "Please provide a title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description"],
      maxlength: [1000, "Description cannot be more than 1000 characters"],
    },
    category: {
      type: String,
      enum: ["academic", "infrastructure", "faculty", "fees", "canteen", "hostel", "facilities", "other"],
      default: "other",
    },
    studentId: {
      type: String,
      required: [true, "Please provide student ID"],
    },
    userId: {
      type: String,
      required: [true, "Please provide user ID"],
    },
    studentName: {
      type: String,
      trim: true,
    },
    studentEmail: {
      type: String,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide valid email"],
    },
    status: {
      type: String,
      enum: ["open", "pending", "in-progress", "resolved", "closed"],
      default: "open",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    attachment: {
      type: attachmentSchema,
      default: null,
    },
    location: {
      type: String,
      trim: true,
    },
    department: {
      type: String,
      trim: true,
    },
    resolutionDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const Complaint =
  mongoose.models.Complaint || mongoose.model<IComplaint>("Complaint", complaintSchema);
