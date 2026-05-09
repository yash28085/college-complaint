import { Feedback } from '@/lib/models/feedback';
import { Complaint } from '@/lib/models/complaint';
import { connectDB } from '@/lib/db';

export async function POST(req: Request) {
  try {
    await connectDB();

    const { complaintId, userId, rating, comment, wouldRecommend } = await req.json();

    if (!complaintId || !userId || !rating) {
      return Response.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return Response.json(
        { success: false, message: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Check if complaint exists
    const complaint = await Complaint.findById(complaintId);
    if (!complaint) {
      return Response.json(
        { success: false, message: 'Complaint not found' },
        { status: 404 }
      );
    }

    // Check if feedback already exists for this complaint
    const existingFeedback = await Feedback.findOne({ complaintId, userId });
    if (existingFeedback) {
      return Response.json(
        { success: false, message: 'Feedback already submitted for this complaint' },
        { status: 400 }
      );
    }

    const feedback = await Feedback.create({
      complaintId,
      userId,
      rating,
      comment: comment || '',
      wouldRecommend: wouldRecommend !== undefined ? wouldRecommend : true,
    });

    return Response.json(
      { success: true, data: feedback },
      { status: 201 }
    );
  } catch (error) {
    console.error('Feedback error:', error);
    return Response.json(
      { success: false, message: 'Error submitting feedback' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const complaintId = url.searchParams.get('complaintId');

    if (!complaintId) {
      return Response.json(
        { success: false, message: 'Complaint ID required' },
        { status: 400 }
      );
    }

    const feedback = await Feedback.find({ complaintId }).sort({ createdAt: -1 });

    return Response.json(
      { success: true, data: feedback },
      { status: 200 }
    );
  } catch (error) {
    console.error('Feedback GET error:', error);
    return Response.json(
      { success: false, message: 'Error fetching feedback' },
      { status: 500 }
    );
  }
}
