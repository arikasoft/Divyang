import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import AssistanceApplication from "@/models/AssistanceApplication";

import { requireAdmin } from "@/lib/admin-auth";

export async function GET(
  request: Request
) {
  /*
   * ==========================================================
   * ADMIN AUTH
   * ==========================================================
   */

  const admin =
    await requireAdmin(
      request
    );

  if (
    admin instanceof NextResponse
  ) {
    return admin;
  }

  try {
    await connectDB();

    const [
      users,
      divyang,
      submitted,
      underReview,
      approved,
      rejected,
      completed,
    ] = await Promise.all([
      User.countDocuments(),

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

      data: {
        users,

        divyang,

        divyangApplications:
          divyang,

        assistanceApplications:
          divyang,

        internship: 0,

        careers: 0,

        donations: 0,

        health: 0,

        status: {
          submitted,

          underReview,

          approved,

          rejected,

          completed,
        },
      },
    });
  } catch (error) {
    console.error(
      "ADMIN ANALYTICS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to load analytics.",
      },
      {
        status: 500,
      }
    );
  }
}