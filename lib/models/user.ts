import mongoose, { Schema, Document, Types } from "mongoose";
import crypto from "crypto";

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  studentId: string;
  password: string;
  role: "student" | "admin" | "staff";
  createdAt: Date;
  updatedAt: Date;
  matchPassword(enteredPassword: string): boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide valid email"],
    },
    studentId: {
      type: String,
      required: [true, "Please provide a student ID"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ["student", "admin", "staff"],
      default: "student",
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  try {
    const hash = crypto
      .createHash("sha256")
      .update(this.password)
      .digest("hex");
    this.password = hash;
  } catch (error: any) {
    throw error;
  }
});

// Method to compare password
userSchema.methods.matchPassword = function (enteredPassword: string) {
  const hash = crypto
    .createHash("sha256")
    .update(enteredPassword)
    .digest("hex");
  return this.password === hash;
};

export const User =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);
