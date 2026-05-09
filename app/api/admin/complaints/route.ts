import { connectDB } from "@/lib/db";
import { Complaint } from "@/lib/models/complaint";
import { User } from "@/lib/models/user";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

// Middleware to verify admin token
async function verifyAdminToken(req: NextRequest) {
  try {
    const token = req.cookies.get("adminToken")?.value || req.headers.get("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return { error: "Unauthorized", status: 401 };
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");

    // Check if user has admin role (either type: admin or role: admin)
    if (decoded.role !== "admin" && decoded.type !== "admin") {
      return { error: "Unauthorized", status: 401 };
    }

    const admin = await User.findById(decoded.id);

    if (!admin || admin.role !== "admin") {
      return { error: "Admin not found or unauthorized", status: 401 };
    }

    return { admin, decoded };
  } catch (error: any) {
    console.error("Token verification error:", error);
    return { error: "Invalid token", status: 401 };
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    // Verify admin token
    const authResult = await verifyAdminToken(req);
    if (authResult.error) {
      return NextResponse.json({ message: authResult.error }, { status: authResult.status });
    }

    // Get filters from query params
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const category = searchParams.get("category");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    // Build filter object
    const filter: any = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    // Get total count
    const total = await Complaint.countDocuments(filter);

    // Get complaints with pagination
    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json(
      {
        complaints,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Get complaints error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
