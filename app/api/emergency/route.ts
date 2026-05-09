import { Emergency } from '@/lib/models/emergency';
import { Notification } from '@/lib/models/notification';
import { connectDB } from '@/lib/db';

export async function POST(req: Request) {
  try {
    await connectDB();

    const { userId, type, description, location, severity } = await req.json();

    if (!userId || !type || !description) {
      return Response.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!['harassment', 'medical', 'safety', 'other'].includes(type)) {
      return Response.json(
        { success: false, message: 'Invalid emergency type' },
        { status: 400 }
      );
    }

    const emergency = await Emergency.create({
      userId,
      type,
      description,
      location: location || '',
      severity: severity || 'high',
      status: 'reported',
    });

    // Create notification for admins/staff
    await Notification.create({
      userId,
      title: `🚨 EMERGENCY: ${type.toUpperCase()}`,
      message: `Emergency reported - ${description}. Location: ${location || 'Not specified'}`,
      type: 'emergency',
      channels: {
        email: true,
        sms: true,
        inApp: true,
      },
    });

    return Response.json(
      { success: true, data: emergency, message: 'Emergency reported. Help is on the way!' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Emergency error:', error);
    return Response.json(
      { success: false, message: 'Error reporting emergency' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const userId = url.searchParams.get('userId');
    const status = url.searchParams.get('status');

    let query: any = {};
    if (userId) query.userId = userId;
    if (status) query.status = status;

    const emergencies = await Emergency.find(query).sort({ createdAt: -1 });

    return Response.json(
      { success: true, data: emergencies },
      { status: 200 }
    );
  } catch (error) {
    console.error('Emergency GET error:', error);
    return Response.json(
      { success: false, message: 'Error fetching emergencies' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const { emergencyId, status, contactedStaff } = await req.json();

    if (!emergencyId) {
      return Response.json(
        { success: false, message: 'Emergency ID required' },
        { status: 400 }
      );
    }

    const emergency = await Emergency.findByIdAndUpdate(
      emergencyId,
      { status, contactedStaff },
      { new: true }
    );

    return Response.json(
      { success: true, data: emergency },
      { status: 200 }
    );
  } catch (error) {
    console.error('Emergency PATCH error:', error);
    return Response.json(
      { success: false, message: 'Error updating emergency' },
      { status: 500 }
    );
  }
}
