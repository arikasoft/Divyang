import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const COOKIE_NAME =
  "ajft_divyang_session";

const SESSION_DAYS = 7;

function createSessionToken() {
  const randomPart =
    crypto.randomBytes(32).toString("hex");

  const timestamp =
    Date.now().toString(36);

  return `${timestamp}.${randomPart}`;
}

export async function POST(
  request: Request
) {
  try {
    await connectDB();

    const body =
      await request.json();

    const email =
      String(body?.email || "")
        .trim()
        .toLowerCase();

    const password =
      String(body?.password || "");

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Email and password are required.",
        },
        {
          status: 400,
        }
      );
    }

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Check account status
     */

    if (!user.active) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Your account is inactive. Please contact support.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * Verify password
     */

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.passwordHash
      );

    if (!passwordMatch) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * AUTH SECRET
     */

    const secret =
      process.env.AUTH_SECRET;

    if (!secret) {
      console.error(
        "AUTH_SECRET is missing."
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Authentication configuration is missing.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * Create session token.
     *
     * For the next dashboard/session layer,
     * this token will be validated server-side.
     */

    const token =
      createSessionToken();

    /*
     * Create a signed session value.
     */

    const payload = JSON.stringify({
      userId: String(user._id),
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      role: user.role,
      active: user.active,
      token,
      issuedAt: Date.now(),
    });

    const encodedPayload =
      Buffer.from(
        payload,
        "utf8"
      ).toString("base64url");

    const signature =
      crypto
        .createHmac(
          "sha256",
          secret
        )
        .update(encodedPayload)
        .digest("base64url");

    const sessionValue =
      `${encodedPayload}.${signature}`;

    /*
     * Response
     */

    const response =
      NextResponse.json({
        success: true,

        message:
          "Login successful.",

        user: {
          id: String(
            user._id
          ),

          fullName:
            user.fullName,

          email:
            user.email,

          phone:
            user.phone,

          role:
            user.role,
        },
      });

    /*
     * Secure HTTP-only cookie
     */

    response.cookies.set({
      name: COOKIE_NAME,

      value:
        sessionValue,

      httpOnly: true,

      secure:
        process.env.NODE_ENV ===
        "production",

      sameSite:
        "lax",

      path: "/",

      maxAge:
        SESSION_DAYS *
        24 *
        60 *
        60,
    });

    console.log(
      "DIVYANG LOGIN SUCCESS:",
      user.email,
      user.role
    );

    return response;

  } catch (error) {
    console.error(
      "DIVYANG LOGIN ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to login. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}