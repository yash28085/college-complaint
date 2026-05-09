import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models/user';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { studentId, password } = await request.json();

    // Validation
    if (!studentId || !password) {
      return NextResponse.json(
        { message: 'Student ID and password are required' },
        { status: 400 }
      );
    }

    // Find user by student ID and select password field
    const user = await User.findOne({ studentId }).select('+password');

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid student ID or password' },
        { status: 401 }
      );
    }

    // Hash the entered password to compare
    const hashedPassword = crypto
      .createHash('sha256')
      .update(password)
      .digest('hex');

    // Check password
    if (user.password !== hashedPassword) {
      return NextResponse.json(
        { message: 'Invalid student ID or password' },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id, 
        studentId: user.studentId,
        role: user.role,
        type: 'user'
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    const response = NextResponse.json(
      {
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          studentId: user.studentId,
          name: user.name,
          role: user.role,
        },
      },
      { status: 200 }
    );

    // Set secure cookie for role-based redirect
    response.cookies.set('userToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
