import { NextResponse } from "next/server";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";
import AssistanceApplication from "@/models/AssistanceApplication";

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
      .createHmac("sha256", secret)
      .update(encodedPayload)
      .digest("base64url");

  const a = Buffer.from(signature);
  const b = Buffer.from(expectedSignature);

  if (a.length !== b.length) {
    return null;
  }

  if (!crypto.timingSafeEqual(a, b)) {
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

function getSessionUser(
  request: Request
) {
  const secret =
    process.env.AUTH_SECRET;

  if (!secret) {
    return null;
  }

  const cookieHeader =
    request.headers.get("cookie") || "";

  const cookie =
    cookieHeader
      .split(";")
      .map((item) => item.trim())
      .find((item) =>
        item.startsWith(
          `${COOKIE_NAME}=`
        )
      );

  if (!cookie) {
    return null;
  }

  return verifySession(
    cookie.substring(
      `${COOKIE_NAME}=`.length
    ),
    secret
  );
}

export async function GET(
  request: Request
) {
  try {
    const session =
      getSessionUser(request);

    if (!session?.userId) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          message:
            "Please login first.",
        },
        { status: 401 }
      );
    }

    const url =
      new URL(request.url);

    const applicationId =
      String(
        url.searchParams.get(
          "applicationId"
        ) || ""
      )
        .trim()
        .toUpperCase();

    if (!applicationId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Application ID is required.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    /*
     * IMPORTANT:
     * User can see only their own application.
     */

    const application =
      await AssistanceApplication.findOne(
        {
          applicationId,
          userId: String(
            session.userId
          ),
        }
      ).lean();

    if (!application) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Application not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,

      application: {
        applicationId:
          application.applicationId,

        fullName:
          application.fullName,

        assistanceType:
          application.assistanceType,

        disabilityType:
          application.disabilityType,

        district:
          application.district,

        state:
          application.state,

        status:
          application.status,

        adminNote:
          application.adminNote || "",

        createdAt:
          application.createdAt,

        updatedAt:
          application.updatedAt,
      },
    });

  } catch (error) {
    console.error(
      "ASSISTANCE STATUS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to check application status.",
      },
      { status: 500 }
    );
  }
}