import { Notification } from '@/lib/models/notification';
import { connectDB } from '@/lib/db';

export async function POST(req: Request) {
  try {
    await connectDB();

    const { userId, complaintId, title, message, type, channels } = await req.json();

    if (!userId || !title || !message) {
      return Response.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const notification = await Notification.create({
      userId,
      complaintId: complaintId || null,
      title,
      message,
      type: type || 'other',
      channels: channels || { email: true, sms: false, inApp: true },
      read: false,
    });

    return Response.json(
      { success: true, data: notification },
      { status: 201 }
    );
  } catch (error) {
    console.error('Notification error:', error);
    return Response.json(
      { success: false, message: 'Error creating notification' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const userId = url.searchParams.get('userId');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const skip = parseInt(url.searchParams.get('skip') || '0');

    if (!userId) {
      return Response.json(
        { success: false, message: 'User ID required' },
        { status: 400 }
      );
    }

    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const unreadCount = await Notification.countDocuments({ userId, read: false });

    return Response.json(
      { success: true, data: notifications, unreadCount },
      { status: 200 }
    );
  } catch (error) {
    console.error('Notification GET error:', error);
    return Response.json(
      { success: false, message: 'Error fetching notifications' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const { notificationId, read } = await req.json();

    if (!notificationId) {
      return Response.json(
        { success: false, message: 'Notification ID required' },
        { status: 400 }
      );
    }

    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { read },
      { new: true }
    );

    return Response.json(
      { success: true, data: notification },
      { status: 200 }
    );
  } catch (error) {
    console.error('Notification PATCH error:', error);
    return Response.json(
      { success: false, message: 'Error updating notification' },
      { status: 500 }
    );
  }
}
