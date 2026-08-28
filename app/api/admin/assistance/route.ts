import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import AssistanceApplication from "@/models/AssistanceApplication";
import { requireAdmin } from "@/lib/admin-auth";

const ALLOWED_STATUS = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "APPROVED",
  "REJECTED",
  "COMPLETED",
] as const;

type AllowedStatus =
  (typeof ALLOWED_STATUS)[number];

function clean(value: unknown) {
  return String(value ?? "").trim();
}

/*
 * ============================================================
 * GET
 * /api/admin/assistance
 *
 * ADMIN ONLY
 * ============================================================
 */

export async function GET(
  request: Request
) {
  /*
   * ADMIN AUTHENTICATION
   */

  const admin =
    await requireAdmin(request);

  if (
    admin instanceof NextResponse
  ) {
    return admin;
  }

  try {
    await connectDB();

    const url =
      new URL(request.url);

    const search =
      clean(
        url.searchParams.get(
          "search"
        )
      );

    const status =
      clean(
        url.searchParams.get(
          "status"
        )
      ).toUpperCase();

    const query: Record<
      string,
      unknown
    > = {};

    /*
     * STATUS FILTER
     */

    if (
      status &&
      ALLOWED_STATUS.includes(
        status as AllowedStatus
      )
    ) {
      query.status = status;
    }

    /*
     * SEARCH
     */

    if (search) {
      query.$or = [
        {
          applicationId: {
            $regex: search,
            $options: "i",
          },
        },

        {
          fullName: {
            $regex: search,
            $options: "i",
          },
        },

        {
          phone: {
            $regex: search,
            $options: "i",
          },
        },

        {
          district: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    /*
     * APPLICATIONS
     */

    const applications =
      await AssistanceApplication
        .find(query)
        .sort({
          createdAt: -1,
        })
        .lean();

    /*
     * COUNTS
     */

    const [
      total,
      submitted,
      underReview,
      approved,
      rejected,
      completed,
    ] = await Promise.all([
      AssistanceApplication.countDocuments(),

      AssistanceApplication.countDocuments({
        status: "SUBMITTED",
      }),

      AssistanceApplication.countDocuments({
        status: "UNDER_REVIEW",
      }),

      AssistanceApplication.countDocuments({
        status: "APPROVED",
      }),

      AssistanceApplication.countDocuments({
        status: "REJECTED",
      }),

      AssistanceApplication.countDocuments({
        status: "COMPLETED",
      }),
    ]);

    return NextResponse.json({
      success: true,

      applications,

      counts: {
        total,
        submitted,
        underReview,
        approved,
        rejected,
        completed,
      },

      admin: {
        id: String(
          admin._id
        ),

        name:
          admin.fullName,

        role:
          admin.role,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN ASSISTANCE GET ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        message:
          "Unable to load assistance applications.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * ============================================================
 * PATCH
 *
 * Update application status
 * and admin note.
 *
 * ADMIN ONLY
 * ============================================================
 */

export async function PATCH(
  request: Request
) {
  /*
   * ADMIN AUTHENTICATION
   */

  const admin =
    await requireAdmin(request);

  if (
    admin instanceof NextResponse
  ) {
    return admin;
  }

  try {
    await connectDB();

    const body =
      await request.json();

    const applicationId =
      clean(
        body?.applicationId
      ).toUpperCase();

    const status =
      clean(
        body?.status
      ).toUpperCase();

    const adminNote =
      clean(
        body?.adminNote
      );

    /*
     * APPLICATION ID
     */

    if (!applicationId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Application ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * STATUS
     */

    if (
      !ALLOWED_STATUS.includes(
        status as AllowedStatus
      )
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid application status.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * FIND APPLICATION
     */

    const application =
      await AssistanceApplication.findOne(
        {
          applicationId,
        }
      );

    if (!application) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Application not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * UPDATE
     */

    application.status =
      status as AllowedStatus;

    application.adminNote =
      adminNote;

    await application.save();

    /*
     * RESPONSE
     */

    return NextResponse.json({
      success: true,

      message:
        "Application updated successfully.",

      application,

      updatedBy: {
        id: String(
          admin._id
        ),

        name:
          admin.fullName,

        role:
          admin.role,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN ASSISTANCE PATCH ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        message:
          "Unable to update application.",
      },
      {
        status: 500,
      }
    );
  }
}