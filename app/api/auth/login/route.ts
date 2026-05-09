import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models/user';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { studentId, password, loginType } = await request.json();

    console.log('📝 Login attempt with studentId:', studentId, 'loginType:', loginType);

    // Validation
    if (!studentId || !password) {
      return NextResponse.json(
        { message: 'Student ID and password are required' },
        { status: 400 }
      );
    }

    // Find user by student ID (include password field)
    const user = await User.findOne({ studentId: { $regex: `^${studentId}$`, $options: 'i' } }).select('+password');
    
    console.log('🔍 User found in database:', !!user);

    if (!user) {
      console.log('❌ No user found with studentId:', studentId);
      return NextResponse.json(
        { message: 'Invalid student ID or password' },
        { status: 401 }
      );
    }

    // Allow login regardless of loginType - redirect will handle role-based routing
    if (loginType === 'admin' && user.role !== 'admin') {
      console.log('❌ User is not an admin:', studentId);
      return NextResponse.json(
        { message: 'This account does not have admin access' },
        { status: 401 }
      );
    }

    console.log('🔐 Checking password...');

    // Check password using the matchPassword method
    const isPasswordValid = await user.matchPassword(password);
    console.log('Password match:', isPasswordValid);

    if (!isPasswordValid) {
      console.log('❌ Password mismatch for user:', studentId);
      return NextResponse.json(
        { message: 'Invalid student ID or password' },
        { status: 401 }
      );
    }

    console.log('✅ Password matched! Generating token...');

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, studentId: user.studentId },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    console.log('✅ Login successful for:', studentId);

    return NextResponse.json(
      {
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          studentId: user.studentId,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('❌ Login error:', error);
    return NextResponse.json(
      { message: error.message || 'An error occurred during login' },
      { status: 500 }
    );
  }
}
