import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import AssistanceApplication, {
  type ApplicationSource,
} from "@/models/AssistanceApplication";

const ALLOWED_SOURCES = [
  "AJMS2026",
  "AJFT2026",
] as const;

function clean(value: unknown) {
  return String(value ?? "").trim();
}

function getSource(
  value: unknown
): ApplicationSource | null {
  const source =
    clean(value).toUpperCase();

  if (
    source === "AJMS2026" ||
    source === "AJFT2026"
  ) {
    return source;
  }

  return null;
}

function getSourceWebsite(
  source: ApplicationSource
) {
  if (source === "AJFT2026") {
    return "ajftrust.org";
  }

  return "ajmsbihar.org";
}

/*
 * ============================================================
 * POST
 *
 * External application submission
 *
 * Sources:
 *
 * ajftrust.org  → AJFT2026
 * ajmsbihar.org → AJMS2026
 *
 * ============================================================
 */

export async function POST(
  request: Request
) {
  try {
    /*
     * --------------------------------------------------------
     * DATABASE
     * --------------------------------------------------------
     */

    await connectDB();

    /*
     * --------------------------------------------------------
     * REQUEST BODY
     * --------------------------------------------------------
     */

    const body =
      await request.json();

    /*
     * --------------------------------------------------------
     * OPTIONAL API KEY
     *
     * If AJFT_EXTERNAL_API_KEY exists,
     * external requests must provide it.
     * --------------------------------------------------------
     */

    const configuredApiKey =
      process.env.AJFT_EXTERNAL_API_KEY;

    const receivedApiKey =
      request.headers.get(
        "x-ajft-api-key"
      );

    if (
      configuredApiKey &&
      receivedApiKey !==
        configuredApiKey
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unauthorized API request.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * SOURCE
     * --------------------------------------------------------
     */

    const source =
      getSource(
        body?.source
      );

    if (!source) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid source. Use AJMS2026 or AJFT2026.",
        },
        {
          status: 400,
        }
      );
    }

    const sourceWebsite =
      getSourceWebsite(
        source
      );

    /*
     * --------------------------------------------------------
     * APPLICANT DETAILS
     * --------------------------------------------------------
     */

    const fullName =
      clean(
        body?.fullName
      );

    const dateOfBirth =
      clean(
        body?.dateOfBirth
      );

    const gender =
      clean(
        body?.gender
      );

    const fatherName =
      clean(
        body?.fatherName
      );

    const motherName =
      clean(
        body?.motherName
      );

    const phone =
      clean(
        body?.phone
      );

    const alternatePhone =
      clean(
        body?.alternatePhone
      );

    const email =
      clean(
        body?.email
      ).toLowerCase();

    /*
     * --------------------------------------------------------
     * ADDRESS
     * --------------------------------------------------------
     */

    const address =
      clean(
        body?.address
      );

    const village =
      clean(
        body?.village
      );

    const postOffice =
      clean(
        body?.postOffice
      );

    const policeStation =
      clean(
        body?.policeStation
      );

    const block =
      clean(
        body?.block
      );

    const district =
      clean(
        body?.district
      );

    const state =
      clean(
        body?.state
      ) || "Bihar";

    const pincode =
      clean(
        body?.pincode
      );

    /*
     * --------------------------------------------------------
     * DISABILITY DETAILS
     * --------------------------------------------------------
     */

    const disabilityType =
      clean(
        body?.disabilityType
      );

    const disabilityPercentage =
      clean(
        body?.disabilityPercentage
      );

    const disabilityCertificateNumber =
      clean(
        body?.disabilityCertificateNumber
      );

    const disabilityCertificateDate =
      clean(
        body?.disabilityCertificateDate
      );

    /*
     * --------------------------------------------------------
     * ASSISTANCE
     * --------------------------------------------------------
     */

    const assistanceType =
      clean(
        body?.assistanceType
      ) ||
      "Divyang Assistance";

    const assistanceSubType =
      clean(
        body?.assistanceSubType
      );

    const description =
      clean(
        body?.description
      );

    /*
     * --------------------------------------------------------
     * OPTIONAL IDs
     * --------------------------------------------------------
     */

    const visitorId =
      clean(
        body?.visitorId
      );

    const userId =
      clean(
        body?.userId
      );

    /*
     * --------------------------------------------------------
     * DOCUMENTS
     * --------------------------------------------------------
     */

    const documents =
      Array.isArray(
        body?.documents
      )
        ? body.documents
            .map(
              (item: unknown) =>
                clean(item)
            )
            .filter(Boolean)
        : [];

    /*
     * --------------------------------------------------------
     * BANK DETAILS
     * --------------------------------------------------------
     */

    const bankName =
      clean(
        body?.bankName
      );

    const accountHolderName =
      clean(
        body?.accountHolderName
      );

    const accountNumber =
      clean(
        body?.accountNumber
      );

    const ifscCode =
      clean(
        body?.ifscCode
      ).toUpperCase();

    /*
     * --------------------------------------------------------
     * VALIDATION
     * --------------------------------------------------------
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

    /*
     * --------------------------------------------------------
     * PHONE VALIDATION
     * --------------------------------------------------------
     */

    const normalizedPhone =
      phone.replace(
        /\D/g,
        ""
      );

    const finalPhone =
      normalizedPhone.length === 12 &&
      normalizedPhone.startsWith(
        "91"
      )
        ? normalizedPhone.slice(2)
        : normalizedPhone;

    if (
      finalPhone.length !== 10
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid 10 digit mobile number.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * EMAIL VALIDATION
     * --------------------------------------------------------
     */

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * PINCODE VALIDATION
     * --------------------------------------------------------
     */

    if (
      pincode &&
      !/^\d{6}$/.test(
        pincode
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid 6 digit pincode.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * APPLICATION ID
     *
     * Example:
     *
     * AJFT2026DIVA8F31A9C2
     * AJMS2026DIVA7K92M4P8
     *
     * --------------------------------------------------------
     */

    const createApplicationId =
      () => {
        const random =
          Math.random()
            .toString(36)
            .substring(2, 12)
            .toUpperCase();

        return `${source}DIVA${random}`;
      };

    let applicationId =
      "";

    let duplicate =
      true;

    for (
      let attempt = 0;
      attempt < 10 &&
      duplicate;
      attempt++
    ) {
      applicationId =
        createApplicationId();

      const existing =
        await AssistanceApplication
          .findOne({
            applicationId,
          })
          .select("_id")
          .lean();

      duplicate =
        Boolean(existing);
    }

    if (duplicate) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to generate a unique application ID. Please try again.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * CREATE APPLICATION
     * --------------------------------------------------------
     */

    const application =
      await AssistanceApplication.create(
        {
          applicationId,

          visitorId:
            visitorId ||
            undefined,

          userId:
            userId ||
            undefined,

          source,

          sourceWebsite,

          fullName,

          dateOfBirth:
            dateOfBirth ||
            undefined,

          gender:
            gender ||
            undefined,

          fatherName:
            fatherName ||
            undefined,

          motherName:
            motherName ||
            undefined,

          phone:
            finalPhone,

          alternatePhone:
            alternatePhone ||
            undefined,

          email:
            email ||
            undefined,

          address:
            address ||
            undefined,

          village:
            village ||
            undefined,

          postOffice:
            postOffice ||
            undefined,

          policeStation:
            policeStation ||
            undefined,

          block:
            block ||
            undefined,

          district,

          state,

          pincode:
            pincode ||
            undefined,

          disabilityType:
            disabilityType ||
            undefined,

          disabilityPercentage:
            disabilityPercentage ||
            undefined,

          disabilityCertificateNumber:
            disabilityCertificateNumber ||
            undefined,

          disabilityCertificateDate:
            disabilityCertificateDate ||
            undefined,

          assistanceType,

          assistanceSubType:
            assistanceSubType ||
            undefined,

          description:
            description ||
            undefined,

          documents,

          bankName:
            bankName ||
            undefined,

          accountHolderName:
            accountHolderName ||
            undefined,

          accountNumber:
            accountNumber ||
            undefined,

          ifscCode:
            ifscCode ||
            undefined,

          status:
            "SUBMITTED",

          adminNote:
            "",
        }
      );

    /*
     * --------------------------------------------------------
     * PORTAL URL
     * --------------------------------------------------------
     */

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const statusUrl =
      `${appUrl}/application-status?id=${encodeURIComponent(
        applicationId
      )}`;

    /*
     * --------------------------------------------------------
     * RESPONSE
     * --------------------------------------------------------
     */

    return NextResponse.json(
      {
        success: true,

        message:
          "Application submitted successfully.",

        application: {
          id:
            applicationId,

          applicationId,

          visitorId:
            visitorId ||
            null,

          fullName:
            application.fullName,

          source,

          sourceWebsite,

          status:
            application.status,

          createdAt:
            application.createdAt,

          statusUrl,
        },

        applicationId,

        redirectUrl:
          statusUrl,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(
      "EXTERNAL APPLICATION ERROR:",
      error
    );

    /*
     * Duplicate application ID
     */

    if (
      typeof error ===
        "object" &&
      error !== null &&
      "code" in error &&
      (error as {
        code?: number;
      }).code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Duplicate application ID. Please try again.",
        },
        {
          status: 409,
        }
      );
    }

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