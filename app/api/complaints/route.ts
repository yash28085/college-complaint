import { connectDB } from "@/lib/db";
import { Complaint } from "@/lib/models/complaint";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET() {
  try {
    await connectDB();

    const complaints = await Complaint.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: complaints,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // Verify token
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');

    // Parse form data
    const formData = await request.formData();
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    const priority = formData.get('priority') as string;
    const file = formData.get('file') as File | null;

    // Validation
    if (!title || !category || !description) {
      return NextResponse.json(
        { message: 'Title, category, and description are required' },
        { status: 400 }
      );
    }

    let fileData = null;
    if (file) {
      const buffer = await file.arrayBuffer();
      fileData = {
        filename: file.name,
        size: file.size,
        mimeType: file.type,
        // In production, upload to cloud storage (S3, Cloudinary, etc)
        // For now, we'll store file metadata
      };
    }

    const complaint = await Complaint.create({
      title,
      category,
      description,
      priority: priority || 'medium',
      studentId: decoded.studentId,
      userId: decoded.userId,
      attachment: fileData,
      status: 'open',
    });

    return NextResponse.json(
      {
        message: 'Complaint submitted successfully',
        data: complaint,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Complaint error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to submit complaint' },
      { status: 500 }
    );
  }
}
