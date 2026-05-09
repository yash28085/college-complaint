import { connectDB } from "@/lib/db";
import Admin from "@/lib/models/admin";
import { User } from "@/lib/models/user";

export async function POST(req: any) {
  try {
    await connectDB();

    // Get query parameters or use defaults
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username") || "BCS2023079";
    const password = searchParams.get("password") || "yash@123";
    const email = searchParams.get("email") || "admin@college.edu";
    const fullName = searchParams.get("fullName") || "Admin User";

    // Check if admin already exists in Admin model
    const existingAdmin = await Admin.findOne({ username });

    if (!existingAdmin) {
      // Create admin in Admin model if it doesn't exist
      const newAdmin = new Admin({
        username,
        email,
        password,
        fullName,
        role: "super-admin",
        permissions: [
          "view_complaints",
          "manage_complaints",
          "edit_complaints",
          "delete_complaints",
          "view_analytics",
          "manage_admins",
        ],
        isActive: true,
      });
      await newAdmin.save();
    }

    // Always create/update User with admin role (ensure User exists for auth)
    let adminUser = await User.findOne({ studentId: username.toLowerCase() });
    if (!adminUser) {
      adminUser = new User({
        name: fullName,
        email,
        studentId: username.toLowerCase(),
        password,
        role: "admin",
      });
      await adminUser.save();
    } else {
      // Update existing user if needed
      adminUser.name = fullName;
      adminUser.password = password;
      adminUser.role = "admin";
      await adminUser.save();
    }

    return new Response(
      JSON.stringify({
        message: "Admin setup complete",
        admin: {
          username,
          email,
          fullName,
          role: "super-admin",
        },
        loginMethods: {
          admin_panel: `/admin/login (Username: ${username})`,
          student_login: `/login (Student ID: ${username})`,
        },
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Seed admin error:", error);
    return new Response(
      JSON.stringify({
        message: "Failed to seed admin",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
