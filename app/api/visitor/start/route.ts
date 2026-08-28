import { NextResponse } from "next/server";
import crypto from "crypto";

import connectDB from "@/lib/mongodb";

/*
 * ============================================================
 * AJFT DIVYANG PORTAL
 * VISITOR ENTRY API
 * ============================================================
 *
 * AJFT2026
 *   ajftrust.org
 *
 * AJMS2026
 *   ajmsbihar.org
 *
 * ============================================================
 */

const SOURCE_CONFIG = {
  AJFT2026: {
    website: "ajftrust.org",
    prefix: "AJFT2026",
  },

  AJMS2026: {
    website: "ajmsbihar.org",
    prefix: "AJMS2026",
  },
} as const;

type Source =
  keyof typeof SOURCE_CONFIG;

/*
 * ============================================================
 * CLEAN
 * ============================================================
 */

function clean(value: unknown): string {
  return String(value ?? "").trim();
}

/*
 * ============================================================
 * SOURCE
 * ============================================================
 */

function normalizeSource(
  value: unknown
): Source | null {
  const source =
    clean(value).toUpperCase();

  if (
    source === "AJFT2026" ||
    source === "AJMS2026"
  ) {
    return source;
  }

  return null;
}

/*
 * ============================================================
 * UNIQUE VISITOR ID
 *
 * Example:
 *
 * AJFT2026DIVA8F31A9C2
 * AJMS2026DIVA7K92M4P8
 *
 * ============================================================
 */

function createVisitorId(
  source: Source
): string {
  const random =
    crypto
      .randomBytes(7)
      .toString("hex")
      .toUpperCase();

  return `${SOURCE_CONFIG[source].prefix}DIVA${random}`;
}

/*
 * ============================================================
 * POST
 *
 * /api/visitor/start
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
     * READ BODY
     * --------------------------------------------------------
     */

    let body: Record<
      string,
      unknown
    > = {};

    try {
      body =
        await request.json();
    } catch {
      body = {};
    }

    /*
     * --------------------------------------------------------
     * SOURCE
     *
     * ONLY source decides the website.
     *
     * We do NOT trust sourceWebsite
     * coming from the browser.
     * --------------------------------------------------------
     */

    const source =
      normalizeSource(
        body?.source
      );

    if (!source) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid source. Use AJFT2026 or AJMS2026.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * SERVER-CONTROLLED WEBSITE
     * --------------------------------------------------------
     */

    const sourceWebsite =
      SOURCE_CONFIG[source]
        .website;

    /*
     * --------------------------------------------------------
     * OPTIONAL REFERRER
     * --------------------------------------------------------
     */

    const referrer =
      clean(
        body?.referrer
      );

    /*
     * --------------------------------------------------------
     * OPTIONAL EXISTING VISITOR ID
     * --------------------------------------------------------
     */

    const existingVisitorId =
      clean(
        body?.visitorId
      );

    /*
     * --------------------------------------------------------
     * RESTORE EXISTING VISITOR
     * --------------------------------------------------------
     */

    if (
      existingVisitorId &&
      existingVisitorId.startsWith(
        `${source}DIVA`
      )
    ) {
      return NextResponse.json(
        {
          success: true,

          message:
            "Existing visitor session restored.",

          visitorId:
            existingVisitorId,

          source,

          sourceWebsite,

          referrer:
            referrer || null,

          portalUrl:
            `/apply?visitorId=${encodeURIComponent(
              existingVisitorId
            )}&source=${encodeURIComponent(
              source
            )}`,
        },
        {
          status: 200,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * CREATE UNIQUE VISITOR ID
     * --------------------------------------------------------
     */

    const visitorId =
      createVisitorId(
        source
      );

    /*
     * --------------------------------------------------------
     * VISITOR INFORMATION
     * --------------------------------------------------------
     */

    const visitor = {
      visitorId,

      source,

      sourceWebsite,

      referrer:
        referrer || null,

      createdAt:
        new Date().toISOString(),
    };

    /*
     * --------------------------------------------------------
     * LOG
     *
     * Database persistence can be added
     * through a Visitor model later.
     * --------------------------------------------------------
     */

    console.log(
      "========================================"
    );

    console.log(
      "AJFT DIVYANG VISITOR START"
    );

    console.log(
      visitor
    );

    console.log(
      "========================================"
    );

    /*
     * --------------------------------------------------------
     * APPLICATION URL
     * --------------------------------------------------------
     */

    const portalUrl =
      `/apply?visitorId=${encodeURIComponent(
        visitorId
      )}&source=${encodeURIComponent(
        source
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
          "Divyang portal visitor started successfully.",

        visitorId,

        source,

        sourceWebsite,

        visitor,

        portalUrl,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(
      "========================================"
    );

    console.error(
      "DIVYANG VISITOR START ERROR"
    );

    console.error(
      error
    );

    console.error(
      "========================================"
    );

    return NextResponse.json(
      {
        success: false,

        message:
          "Unable to start Divyang portal.",
      },
      {
        status: 500,
      }
    );
  }
}