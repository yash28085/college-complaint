import { connectDB } from "@/lib/db";
import Admin from "@/lib/models/admin";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { username, email, password, confirmPassword, fullName } = await req.json();

    // Validate input
    if (!username || !email || !password || !confirmPassword || !fullName) {
      return NextResponse.json(
        { message: "Please provide all required fields" },
        { status: 400 }
      );
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      return NextResponse.json(
        { message: "Passwords do not match" },
        { status: 400 }
      );
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [{ username }, { email }],
    });

    if (existingAdmin) {
      return NextResponse.json(
        { message: "Username or email already exists" },
        { status: 409 }
      );
    }

    // Create new admin
    const newAdmin = new Admin({
      username,
      email,
      password,
      fullName,
      role: "admin",
      permissions: ["view_complaints", "manage_complaints", "edit_complaints", "delete_complaints"],
    });

    await newAdmin.save();

    // Generate token
    const token = jwt.sign(
      {
        id: newAdmin._id,
        username: newAdmin.username,
        role: newAdmin.role,
        type: "admin",
      },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    // Create response
    const response = NextResponse.json(
      {
        message: "Admin account created successfully",
        admin: {
          id: newAdmin._id,
          username: newAdmin.username,
          email: newAdmin.email,
          fullName: newAdmin.fullName,
          role: newAdmin.role,
        },
        token,
      },
      { status: 201 }
    );

    // Set secure cookie
    response.cookies.set("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60,
    });

    return response;
  } catch (error: any) {
    console.error("Admin signup error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
