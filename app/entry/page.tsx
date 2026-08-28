"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Accessibility,
  Loader2,
  ShieldCheck,
} from "lucide-react";

type Source = "AJMS2026" | "AJFT2026";

export default function EntryPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    let cancelled = false;

    async function startPortal() {
      try {
        /*
         * ====================================================
         * READ SOURCE FROM URL
         *
         * AJFT:
         * https://ajmsbihar.org/entry?source=AJFT2026
         *
         * AJMS:
         * https://ajmsbihar.org/entry?source=AJMS2026
         *
         * ====================================================
         */

        const params =
          new URLSearchParams(
            window.location.search
          );

        const sourceParam =
          (
            params.get("source") ||
            "AJMS2026"
          )
            .trim()
            .toUpperCase();

        const source: Source =
          sourceParam === "AJFT2026"
            ? "AJFT2026"
            : "AJMS2026";

        /*
         * ====================================================
         * START VISITOR
         * ====================================================
         */

        const response =
          await fetch(
            "/api/visitor/start",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              credentials: "include",

              body: JSON.stringify({
                source,

                sourceWebsite:
                  source === "AJFT2026"
                    ? "ajftrust.org"
                    : "ajmsbihar.org",
              }),
            }
          );

        /*
         * ====================================================
         * CHECK RESPONSE TYPE
         * ====================================================
         */

        const contentType =
          response.headers.get(
            "content-type"
          ) || "";

        if (
          !contentType.includes(
            "application/json"
          )
        ) {
          throw new Error(
            `Visitor API returned non-JSON response (${response.status}).`
          );
        }

        const data =
          await response.json();

        /*
         * ====================================================
         * API ERROR
         * ====================================================
         */

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to start the Divyang portal."
          );
        }

        /*
         * ====================================================
         * GET VISITOR ID
         * ====================================================
         */

        const visitorId =
          data?.visitorId ||
          data?.visitor?.visitorId ||
          data?.visitor?.id ||
          data?.id;

        if (!visitorId) {
          throw new Error(
            "Visitor ID was not returned by the portal."
          );
        }

        if (cancelled) {
          return;
        }

        /*
         * ====================================================
         * REDIRECT
         *
         * Keep both visitorId and source.
         * ====================================================
         */

        const destination =
          `/apply?visitorId=${encodeURIComponent(
            String(visitorId)
          )}&source=${encodeURIComponent(
            source
          )}`;

        router.replace(
          destination
        );
      } catch (err) {
        console.error(
          "DIVYANG ENTRY ERROR:",
          err
        );

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to open Divyang Assistance Portal."
          );

          setLoading(false);
        }
      }
    }

    startPortal();

    return () => {
      cancelled = true;
    };
  }, [router]);

  /*
   * ==========================================================
   * ERROR
   * ==========================================================
   */

  if (!loading && error) {
    return (
      <main
        className="
          flex
          min-h-[70vh]
          items-center
          justify-center
          bg-[#F5FAFB]
          px-5
        "
      >
        <div
          className="
            w-full
            max-w-lg
            rounded-3xl
            border
            border-[#DCE8EC]
            bg-white
            p-7
            text-center
            shadow-[0_20px_60px_rgba(16,42,67,0.10)]
            md:p-10
          "
        >
          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-[#EEF6F8]
              text-[#176B87]
            "
          >
            <Accessibility
              size={30}
            />
          </div>

          <h1
            className="
              mt-5
              text-xl
              font-black
              text-[#102A43]
              md:text-2xl
            "
          >
            Divyang Assistance Portal
          </h1>

          <p
            className="
              mt-3
              text-sm
              leading-6
              text-[#687B89]
            "
          >
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              window.location.reload()
            }
            className="
              mt-6
              rounded-full
              bg-[#176B87]
              px-6
              py-3
              text-xs
              font-black
              text-white
              shadow-lg
              shadow-[#176B87]/20
              transition
              hover:-translate-y-0.5
              hover:bg-[#0F5268]
            "
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  /*
   * ==========================================================
   * LOADING
   * ==========================================================
   */

  return (
    <main
      className="
        flex
        min-h-[70vh]
        items-center
        justify-center
        bg-gradient-to-br
        from-[#F7FBFC]
        via-white
        to-[#EEF7F9]
        px-5
      "
    >
      <div
        className="
          w-full
          max-w-xl
          text-center
        "
      >
        {/* ICON */}

        <div
          className="
            mx-auto
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-[1.7rem]
            bg-[#176B87]
            text-white
            shadow-[0_20px_50px_rgba(23,107,135,0.25)]
          "
        >
          <Accessibility
            size={38}
          />
        </div>

        {/* TITLE */}

        <h1
          className="
            mt-7
            font-serif
            text-2xl
            font-bold
            text-[#102A43]
            md:text-3xl
          "
        >
          Divyang Assistance Portal
        </h1>

        <p
          className="
            mx-auto
            mt-3
            max-w-md
            text-sm
            leading-6
            text-[#718394]
          "
        >
          आपका आवेदन पोर्टल तैयार किया जा रहा है।
          कृपया कुछ क्षण प्रतीक्षा करें।
        </p>

        {/* LOADER */}

        <div
          className="
            mt-7
            flex
            items-center
            justify-center
            gap-2
            text-xs
            font-bold
            text-[#176B87]
          "
        >
          <Loader2
            size={16}
            className="animate-spin"
          />

          Opening secure portal...
        </div>

        {/* SECURITY */}

        <div
          className="
            mx-auto
            mt-8
            flex
            max-w-sm
            items-center
            justify-center
            gap-2
            rounded-full
            border
            border-[#DCE8EC]
            bg-white
            px-4
            py-2.5
            text-[9px]
            font-bold
            text-[#718394]
            shadow-sm
          "
        >
          <ShieldCheck
            size={13}
            className="text-[#176B87]"
          />

          Secure Applicant Identification
        </div>
      </div>
    </main>
  );
}