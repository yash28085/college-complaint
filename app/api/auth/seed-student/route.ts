import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/user";

export async function POST(req: any) {
  try {
    await connectDB();

    // Get query parameters or use defaults
    const { searchParams } = new URL(req.url);
    const studentId = searchParams.get("studentId") || "STU001";
    const password = searchParams.get("password") || "student@123";
    const email = searchParams.get("email") || "student@college.edu";
    const name = searchParams.get("name") || "Test Student";

    // Check if student already exists
    const existingStudent = await User.findOne({ studentId: studentId.toLowerCase() });

    if (existingStudent) {
      return new Response(
        JSON.stringify({
          message: "Student already exists",
          student: {
            studentId: existingStudent.studentId,
            email: existingStudent.email,
            name: existingStudent.name,
            role: existingStudent.role,
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // Create new student
    const newStudent = new User({
      studentId: studentId.toLowerCase(),
      email,
      password,
      name,
      role: "student",
    });

    await newStudent.save();

    return new Response(
      JSON.stringify({
        message: "Student created successfully",
        student: {
          studentId: newStudent.studentId,
          email: newStudent.email,
          name: newStudent.name,
          role: newStudent.role,
        },
        loginCredentials: {
          studentId: newStudent.studentId,
          password,
        },
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Seed student error:", error);
    return new Response(
      JSON.stringify({
        message: "Failed to seed student",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
