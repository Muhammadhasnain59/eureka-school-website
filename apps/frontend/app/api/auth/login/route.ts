import { NextResponse } from "next/server";
import type { UserRole } from "@eureka/shared";

// Demo user store for seamless local testing & verification
const DEMO_USERS = [
  {
    id: "p-101",
    email: "parent@eureka.edu.pk",
    password: "parent123password",
    name: "Tariq Mehmood",
    role: "PARENT" as UserRole,
    campusId: "c-1",
  },
  {
    id: "s-101",
    email: "teacher@eureka.edu.pk",
    password: "teacher123password",
    name: "Mrs. Ayesha Khan",
    role: "STAFF" as UserRole,
    campusId: "c-1",
  },
  {
    id: "a-101",
    email: "admin@eureka.edu.pk",
    password: "admin123password",
    name: "School Administrator",
    role: "ADMIN" as UserRole,
    campusId: "c-1",
  },
];

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json();

    const normalizedEmail = (email || "").trim().toLowerCase();
    const foundUser = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!foundUser) {
      return NextResponse.json(
        { success: false, message: "Invalid email address or password. Try a demo account below." },
        { status: 401 }
      );
    }

    // Role check if user selected a specific portal role
    if (role && foundUser.role !== role && foundUser.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          message: `This account is registered as ${foundUser.role}. Please select the ${foundUser.role} portal.`,
        },
        { status: 403 }
      );
    }

    const { password: _, ...userWithoutPassword } = foundUser;

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "An error occurred during authentication." },
      { status: 500 }
    );
  }
}
