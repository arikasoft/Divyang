import { NextResponse } from "next/server";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const COOKIE_NAME =
  "ajft_divyang_session";

function verifySession(
  value: string,
  secret: string
) {
  const parts = value.split(".");

  if (parts.length !== 2) {
    return null;
  }

  const [
    encodedPayload,
    signature,
  ] = parts;

  const expectedSignature =
    crypto
      .createHmac(
        "sha256",
        secret
      )
      .update(encodedPayload)
      .digest("base64url");

  if (
    !crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    )
  ) {
    return null;
  }

  try {
    return JSON.parse(
      Buffer.from(
        encodedPayload,
        "base64url"
      ).toString("utf8")
    );
  } catch {
    return null;
  }
}

export async function GET(
  request: Request
) {
  try {
    const secret =
      process.env.AUTH_SECRET;

    if (!secret) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
        },
        { status: 500 }
      );
    }

    const cookieHeader =
      request.headers.get(
        "cookie"
      ) || "";

    const match =
      cookieHeader
        .split(";")
        .map((item) => item.trim())
        .find((item) =>
          item.startsWith(
            `${COOKIE_NAME}=`
          )
        );

    if (!match) {
      return NextResponse.json({
        success: true,
        authenticated: false,
      });
    }

    const sessionValue =
      match.substring(
        `${COOKIE_NAME}=`.length
      );

    const session =
      verifySession(
        sessionValue,
        secret
      );

    if (!session) {
      return NextResponse.json({
        success: true,
        authenticated: false,
      });
    }

    await connectDB();

    const user =
      await User.findById(
        session.userId
      ).lean();

    if (!user || !user.active) {
      return NextResponse.json({
        success: true,
        authenticated: false,
      });
    }

    return NextResponse.json({
      success: true,

      authenticated: true,

      user: {
        id: String(user._id),
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  } catch (error) {
    console.error(
      "SESSION ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        authenticated: false,
      },
      { status: 500 }
    );
  }
}