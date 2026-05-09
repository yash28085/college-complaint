import { connectDB } from "@/lib/db";
import Admin from "@/lib/models/admin";
import { User } from "@/lib/models/user";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { username, password } = await req.json();

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        { message: "Please provide username and password" },
        { status: 400 }
      );
    }

    // Find admin and select password (case-insensitive username)
    const admin = await Admin.findOne({ username: username.toLowerCase(), isActive: true }).select("+password");

    if (!admin) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Check password
    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    // Find corresponding User with admin role (case-insensitive)
    const adminUser = await User.findOne({ 
      studentId: admin.username.toLowerCase(), 
      role: "admin" 
    });
    
    if (!adminUser) {
      return NextResponse.json(
        { message: "Admin user record not found" },
        { status: 401 }
      );
    }

    // Generate token using User ID (not Admin ID)
    const token = jwt.sign(
      {
        id: adminUser._id,
        username: adminUser.studentId,
        name: adminUser.name,
        role: "admin",
        type: "admin",
      },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    // Create response
    const response = NextResponse.json(
      {
        message: "Login successful",
        admin: {
          id: adminUser._id,
          username: adminUser.studentId,
          email: adminUser.email,
          fullName: adminUser.name,
          role: adminUser.role,
          permissions: admin.permissions,
        },
        token,
      },
      { status: 200 }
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
    console.error("Admin login error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
