import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/user";
import crypto from "crypto";

export async function POST(req: any) {
  try {
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: "admin" });

    if (existingAdmin) {
      return new Response(
        JSON.stringify({
          message: "Admin user already exists",
          admin: {
            name: existingAdmin.name,
            studentId: existingAdmin.studentId,
            role: existingAdmin.role,
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // Hash the password
    const hashedPassword = crypto
      .createHash("sha256")
      .update("admin123")
      .digest("hex");

    // Create admin user
    const adminUser = new User({
      name: "Admin User",
      email: "admin@college.edu",
      studentId: "ADMIN001",
      password: hashedPassword,
      role: "admin",
      notificationPreferences: {
        emailNotifications: true,
        smsNotifications: false,
        inAppNotifications: true,
      },
    });

    await adminUser.save();

    return new Response(
      JSON.stringify({
        message: "Admin user created successfully",
        admin: {
          name: adminUser.name,
          email: adminUser.email,
          studentId: adminUser.studentId,
          role: adminUser.role,
        },
        credentials: {
          studentId: "ADMIN001",
          password: "admin123",
        },
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Seed admin error:", error);
    return new Response(
      JSON.stringify({
        message: "Failed to seed admin user",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
