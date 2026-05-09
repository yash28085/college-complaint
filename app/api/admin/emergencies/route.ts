import { connectDB } from "@/lib/db";
import { Emergency } from "@/lib/models/emergency";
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

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;

    // Build filter
    const filter: any = {};
    if (status) {
      filter.status = status;
    }

    // Fetch emergencies
    const emergencies = await Emergency.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Emergency.countDocuments(filter);

    // Get student info for each emergency
    const emergenciesWithUser = await Promise.all(
      emergencies.map(async (emergency: any) => {
        const user = await User.findById(emergency.userId).select("name studentId email");
        return {
          ...emergency.toObject(),
          student: user,
        };
      })
    );

    return NextResponse.json(
      {
        success: true,
        data: emergenciesWithUser,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error fetching emergencies:", error);
    return NextResponse.json(
      { message: "Error fetching emergencies", error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    // Verify admin token
    const authResult = await verifyAdminToken(req);
    if (authResult.error) {
      return NextResponse.json({ message: authResult.error }, { status: authResult.status });
    }

    const { emergencyId, status, contactedStaff } = await req.json();

    if (!emergencyId) {
      return NextResponse.json({ message: "Emergency ID required" }, { status: 400 });
    }

    const emergency = await Emergency.findByIdAndUpdate(
      emergencyId,
      {
        status: status || "acknowledged",
        contactedStaff: contactedStaff || authResult.decoded.username,
      },
      { new: true }
    );

    return NextResponse.json(
      {
        success: true,
        data: emergency,
        message: "Emergency updated successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating emergency:", error);
    return NextResponse.json(
      { message: "Error updating emergency", error: error.message },
      { status: 500 }
    );
  }
}
