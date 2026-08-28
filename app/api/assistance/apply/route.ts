import { NextResponse } from "next/server";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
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
      .createHmac(
        "sha256",
        secret
      )
      .update(encodedPayload)
      .digest("base64url");

  const receivedBuffer =
    Buffer.from(signature);

  const expectedBuffer =
    Buffer.from(
      expectedSignature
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

function getSessionUser(
  request: Request
) {
  const secret =
    process.env.AUTH_SECRET;

  if (!secret) {
    return null;
  }

  const cookieHeader =
    request.headers.get(
      "cookie"
    ) || "";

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

  const sessionValue =
    cookie.substring(
      `${COOKIE_NAME}=`.length
    );

  return verifySession(
    sessionValue,
    secret
  );
}

function createApplicationId() {
  const random =
    crypto
      .randomBytes(5)
      .toString("hex")
      .toUpperCase();

  return `AJFT-DIV-${new Date().getFullYear()}-${random}`;
}

function clean(
  value: unknown
) {
  return String(
    value ?? ""
  ).trim();
}

export async function POST(
  request: Request
) {
  try {
    /*
     * ========================================================
     * AUTHENTICATION
     * ========================================================
     */

    const session =
      getSessionUser(request);

    if (!session?.userId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please login before submitting an application.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * ========================================================
     * DATABASE
     * ========================================================
     */

    await connectDB();

    const user =
      await User.findById(
        session.userId
      );

    if (!user || !user.active) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Your account is not active.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * ========================================================
     * REQUEST BODY
     * ========================================================
     */

    const body =
      await request.json();

    const fullName =
      clean(body.fullName);

    const email =
      clean(body.email).toLowerCase();

    const phone =
      clean(body.phone);

    const dateOfBirth =
      clean(body.dateOfBirth);

    const gender =
      clean(body.gender);

    const disabilityType =
      clean(body.disabilityType);

    const disabilityPercentage =
      clean(
        body.disabilityPercentage
      );

    const address =
      clean(body.address);

    const village =
      clean(body.village);

    const district =
      clean(body.district);

    const state =
      clean(body.state);

    const pincode =
      clean(body.pincode);

    const assistanceType =
      clean(body.assistanceType);

    const description =
      clean(body.description);

    /*
     * ========================================================
     * REQUIRED VALIDATION
     * ========================================================
     */

    if (!fullName) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Full name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Email is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!phone) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Mobile number is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!disabilityType) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Disability type is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!address) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Address is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!district) {
      return NextResponse.json(
        {
          success: false,
          message:
            "District is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!state) {
      return NextResponse.json(
        {
          success: false,
          message:
            "State is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!pincode) {
      return NextResponse.json(
        {
          success: false,
          message:
            "PIN code is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!assistanceType) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Assistance type is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!description) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please describe your requirement.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * ========================================================
     * BASIC VALIDATION
     * ========================================================
     */

    if (
      !/^\d{10}$/.test(phone)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid 10-digit mobile number.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !/^\d{6}$/.test(pincode)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid 6-digit PIN code.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * ========================================================
     * EMAIL SECURITY
     * ========================================================
     *
     * Use account email instead of trusting arbitrary
     * email supplied by browser.
     */

    const finalEmail =
      user.email;

    /*
     * ========================================================
     * APPLICATION ID
     * ========================================================
     */

    let applicationId = "";

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate =
        createApplicationId();

      const exists =
        await AssistanceApplication.exists(
          {
            applicationId:
              candidate,
          }
        );

      if (!exists) {
        applicationId =
          candidate;
        break;
      }
    }

    if (!applicationId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to generate application ID. Please try again.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * ========================================================
     * SAVE APPLICATION
     * ========================================================
     */

    const application =
      await AssistanceApplication.create(
        {
          applicationId,

          userId:
            String(user._id),

          fullName:
            user.fullName ||
            fullName,

          email:
            finalEmail,

          phone:
            user.phone ||
            phone,

          dateOfBirth,

          gender,

          disabilityType,

          disabilityPercentage,

          address,

          village,

          district,

          state,

          pincode,

          assistanceType,

          description,

          status:
            "SUBMITTED",

          adminNote:
            "",
        }
      );

    /*
     * ========================================================
     * SUCCESS
     * ========================================================
     */

    return NextResponse.json(
      {
        success: true,

        message:
          "Application submitted successfully.",

        application: {
          applicationId:
            application.applicationId,

          status:
            application.status,

          fullName:
            application.fullName,

          assistanceType:
            application.assistanceType,

          createdAt:
            application.createdAt,
        },
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(
      "ASSISTANCE APPLICATION ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to submit application. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}