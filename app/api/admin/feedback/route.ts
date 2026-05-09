import { connectDB } from "@/lib/db";
import { Feedback } from "@/lib/models/feedback";
import { User } from "@/lib/models/user";
import { Complaint } from "@/lib/models/complaint";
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
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const complaintId = searchParams.get("complaintId");

    const skip = (page - 1) * limit;

    // Build filter
    const filter: any = {};
    if (complaintId) {
      filter.complaintId = complaintId;
    }

    // Fetch feedback
    const feedback = await Feedback.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Feedback.countDocuments(filter);

    // Get student and complaint info for each feedback
    const feedbackWithDetails = await Promise.all(
      feedback.map(async (fb: any) => {
        const student = await User.findById(fb.userId).select("name studentId email");
        const complaint = await Complaint.findById(fb.complaintId).select("title category");
        return {
          ...fb.toObject(),
          student,
          complaint,
        };
      })
    );

    // Calculate stats
    const allFeedback = await Feedback.find(filter);
    const avgRating = allFeedback.length > 0
      ? (allFeedback.reduce((sum: number, fb: any) => sum + fb.rating, 0) / allFeedback.length).toFixed(2)
      : 0;

    const recommendCount = allFeedback.filter((fb: any) => fb.wouldRecommend).length;

    return NextResponse.json(
      {
        success: true,
        data: feedbackWithDetails,
        stats: {
          totalFeedback: allFeedback.length,
          avgRating,
          recommendationRate: allFeedback.length > 0
            ? ((recommendCount / allFeedback.length) * 100).toFixed(2)
            : 0,
        },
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
    console.error("Error fetching feedback:", error);
    return NextResponse.json(
      { message: "Error fetching feedback", error: error.message },
      { status: 500 }
    );
  }
}
