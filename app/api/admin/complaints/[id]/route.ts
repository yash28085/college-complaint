import { connectDB } from "@/lib/db";
import { Complaint } from "@/lib/models/complaint";
import { User } from "@/lib/models/user";
import { Notification } from "@/lib/models/notification";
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

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    // Verify admin token
    const authResult = await verifyAdminToken(req);
    if (authResult.error) {
      return NextResponse.json({ message: authResult.error }, { status: authResult.status });
    }

    const { id } = await params;
    const updates = await req.json();
    const oldStatus = (await Complaint.findById(id))?.status;

    // Find and update complaint
    const complaint = await Complaint.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return NextResponse.json(
        { message: "Complaint not found" },
        { status: 404 }
      );
    }

    // Create notification if status changed
    if (updates.status && oldStatus !== updates.status) {
      const student = await User.findById(complaint.studentId || complaint.userId);
      
      let notificationMessage = `Your complaint status has been updated to: ${updates.status}`;
      let notificationType = 'complaint-update';

      if (updates.status === 'resolved') {
        notificationMessage = `Your complaint "${complaint.title}" has been resolved!`;
        notificationType = 'resolution-status';
      }

      await Notification.create({
        userId: complaint.studentId || complaint.userId,
        complaintId: id,
        title: `📝 Complaint Update: ${complaint.title}`,
        message: notificationMessage,
        type: notificationType,
        channels: {
          email: true,
          sms: updates.status === 'resolved',
          inApp: true,
        },
        read: false,
      });
    }

    return NextResponse.json(
      { message: "Complaint updated successfully", complaint },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Update complaint error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    // Verify admin token
    const authResult = await verifyAdminToken(req);
    if (authResult.error) {
      return NextResponse.json({ message: authResult.error }, { status: authResult.status });
    }

    const { id } = await params;

    // Find and delete complaint
    const complaint = await Complaint.findByIdAndDelete(id);

    if (!complaint) {
      return NextResponse.json(
        { message: "Complaint not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Complaint deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Delete complaint error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    // Verify admin token
    const authResult = await verifyAdminToken(req);
    if (authResult.error) {
      return NextResponse.json({ message: authResult.error }, { status: authResult.status });
    }

    const { id } = await params;

    // Find complaint
    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return NextResponse.json(
        { message: "Complaint not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ complaint }, { status: 200 });
  } catch (error: any) {
    console.error("Get complaint error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
