import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models/user';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { studentId, password, name, email } = await request.json();

    // Validation
    if (!studentId || !password || !name || !email) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if student already exists
    const existingUser = await User.findOne({ studentId });

    if (existingUser) {
      return NextResponse.json(
        { message: 'Student ID already registered' },
        { status: 409 }
      );
    }

    // Create new user
    const newUser = new User({
      studentId,
      password,
      name,
      email,
      role: 'student',
      notificationPreferences: {
        emailNotifications: true,
        smsNotifications: false,
        inAppNotifications: true,
      },
    });

    await newUser.save();

    // Generate JWT token for auto-login
    const token = jwt.sign(
      { userId: newUser._id, studentId: newUser.studentId },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    return NextResponse.json(
      {
        message: 'Registration successful',
        token,
        user: {
          _id: newUser._id.toString(),
          studentId: newUser.studentId,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { message: error.message || 'An error occurred during registration' },
      { status: 500 }
    );
  }
}
