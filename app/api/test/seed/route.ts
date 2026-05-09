import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models/user';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    console.log('✅ Connected to database for seeding');

    // Delete existing test users if any
    await User.deleteMany({ studentId: { $in: ['TEST001', 'ADMIN001', 'STAFF001'] } });
    console.log('🗑️  Deleted existing test users');

    // Create test students
    const students = [
      {
        name: 'Raj Kumar Singh',
        email: 'raj@invertis.edu.in',
        studentId: 'TEST001',
        password: 'password123',
        role: 'student',
      },
      {
        name: 'Priya Sharma',
        email: 'priya@invertis.edu.in',
        studentId: 'TEST002',
        password: 'password123',
        role: 'student',
      },
      {
        name: 'Admin User',
        email: 'admin@invertis.edu.in',
        studentId: 'ADMIN001',
        password: 'admin123',
        role: 'admin',
      },
      {
        name: 'Staff User',
        email: 'staff@invertis.edu.in',
        studentId: 'STAFF001',
        password: 'staff123',
        role: 'staff',
      },
    ];

    const createdUsers = [];

    for (const studentData of students) {
      const user = new User(studentData);
      await user.save();
      createdUsers.push({
        name: studentData.name,
        studentId: studentData.studentId,
        password: studentData.password, // Show plain password only for seeding
      });
    }

    console.log('✅ Test users created successfully');

    return NextResponse.json(
      {
        message: 'Test users created successfully!',
        credentials: createdUsers,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('❌ Seed error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to create test users' },
      { status: 500 }
    );
  }
}
