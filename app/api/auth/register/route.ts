import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

function clean(value: unknown) {
  return String(value ?? "").trim();
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const fullName =
      clean(body?.fullName);

    const email =
      clean(body?.email).toLowerCase();

    const phone =
      clean(body?.phone);

    const password =
      String(body?.password ?? "");

    if (!fullName) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Full name is required.",
        },
        { status: 400 }
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Valid email is required.",
        },
        { status: 400 }
      );
    }

    if (!phone) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Phone number is required.",
        },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const existing =
      await User.findOne({
        email,
      }).lean();

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message:
            "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    const passwordHash =
      await bcrypt.hash(
        password,
        12
      );

    const user =
      await User.create({
        fullName,
        email,
        phone,
        passwordHash,
        role: "beneficiary",
        active: true,
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Beneficiary account created successfully.",
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "BENEFICIARY REGISTER ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to create account.",
      },
      { status: 500 }
    );
  }
}