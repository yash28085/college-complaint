import { Complaint } from '@/lib/models/complaint';
import { connectDB } from '@/lib/db';

export async function GET(req: Request) {
  try {
    await connectDB();

    // Get complaint counts by category
    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          urgent: {
            $sum: { $cond: [{ $eq: ['$priority', 'urgent'] }, 1, 0] },
          },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] },
          },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Get complaint counts by location
    const locationStats = await Complaint.aggregate([
      {
        $match: { location: { $exists: true, $ne: null } },
      },
      {
        $group: {
          _id: '$location',
          count: { $sum: 1 },
          urgent: {
            $sum: { $cond: [{ $eq: ['$priority', 'urgent'] }, 1, 0] },
          },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] },
          },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Get complaint counts by status
    const statusStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get priority distribution
    const priorityStats = await Complaint.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get time series data (complaints over last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const timeSeriesData = await Complaint.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const totalComplaints = await Complaint.countDocuments();
    const resolvedComplaints = await Complaint.countDocuments({ status: 'resolved' });
    const openComplaints = await Complaint.countDocuments({ status: 'open' });
    const urgentComplaints = await Complaint.countDocuments({ priority: 'urgent' });

    return Response.json(
      {
        success: true,
        data: {
          summary: {
            total: totalComplaints,
            resolved: resolvedComplaints,
            open: openComplaints,
            urgent: urgentComplaints,
            resolutionRate: totalComplaints > 0 ? ((resolvedComplaints / totalComplaints) * 100).toFixed(2) : 0,
          },
          categoryStats,
          locationStats,
          statusStats,
          priorityStats,
          timeSeriesData,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Heatmap data error:', error);
    return Response.json(
      { success: false, message: 'Error fetching heatmap data' },
      { status: 500 }
    );
  }
}
