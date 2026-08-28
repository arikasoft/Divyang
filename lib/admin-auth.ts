import { NextResponse } from "next/server";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const COOKIE_NAME =
  "ajft_divyang_session";

/*
 * ============================================================
 * SESSION VERIFY
 * ============================================================
 */

function verifySession(
  value: string,
  secret: string
) {
  const parts =
    value.split(".");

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

  /*
   * Prevent timingSafeEqual length error
   */

  const receivedBuffer =
    Buffer.from(
      signature,
      "utf8"
    );

  const expectedBuffer =
    Buffer.from(
      expectedSignature,
      "utf8"
    );

  if (
    receivedBuffer.length !==
    expectedBuffer.length
  ) {
    return null;
  }

  if (
    !crypto.timingSafeEqual(
      receivedBuffer,
      expectedBuffer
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

/*
 * ============================================================
 * GET SESSION COOKIE
 * ============================================================
 */

function getSessionCookie(
  request: Request
) {
  const cookieHeader =
    request.headers.get(
      "cookie"
    ) || "";

  const match =
    cookieHeader
      .split(";")
      .map(
        (item) => item.trim()
      )
      .find(
        (item) =>
          item.startsWith(
            `${COOKIE_NAME}=`
          )
      );

  if (!match) {
    return null;
  }

  return match.substring(
    `${COOKIE_NAME}=`.length
  );
}

/*
 * ============================================================
 * REQUIRE ADMIN
 * ============================================================
 *
 * Returns:
 *
 *   User
 *
 * OR
 *
 *   NextResponse
 *
 * ============================================================
 */

export async function requireAdmin(
  request: Request
) {
  try {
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
     * Get session cookie
     */

    const sessionValue =
      getSessionCookie(
        request
      );

    if (!sessionValue) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Admin authentication required.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Verify HMAC signature
     */

    const session =
      verifySession(
        sessionValue,
        secret
      );

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid or expired session.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Session must contain userId
     */

    if (!session.userId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid session.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Verify user from database.
     *
     * Never trust role/active information
     * directly from the client cookie.
     */

    await connectDB();

    const user =
      await User.findById(
        session.userId
      );

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message:
            "User account not found.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Account active check
     */

    if (!user.active) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Your account is inactive.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * ADMIN ROLE CHECK
     */

    if (
      user.role !== "admin"
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Administrator access required.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * SUCCESS
     */

    return user;
  } catch (error) {
    console.error(
      "REQUIRE ADMIN ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Authentication service unavailable.",
      },
      {
        status: 500,
      }
    );
  }
}