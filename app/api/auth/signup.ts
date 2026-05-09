import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models/user';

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
      password, // In production, hash this with bcrypt
      name,
      email,
    });

    await newUser.save();

    return NextResponse.json(
      {
        message: 'Registration successful',
        user: {
          id: newUser._id,
          studentId: newUser.studentId,
          name: newUser.name,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { message: 'An error occurred during registration' },
      { status: 500 }
    );
  }
}
