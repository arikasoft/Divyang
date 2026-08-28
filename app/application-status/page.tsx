"use client";

import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileSearch,
  HeartHandshake,
  Loader2,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import {
  FormEvent,
  useState,
} from "react";

import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

type Application = {
  applicationId: string;
  fullName: string;
  assistanceType: string;
  disabilityType: string;
  district: string;
  state: string;
  status:
    | "SUBMITTED"
    | "UNDER_REVIEW"
    | "APPROVED"
    | "REJECTED"
    | "COMPLETED";
  adminNote: string;
  createdAt: string;
  updatedAt: string;
};

const steps = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "APPROVED",
  "COMPLETED",
] as const;

function statusIndex(
  status: Application["status"]
) {
  if (status === "REJECTED") {
    return -1;
  }

  return steps.indexOf(
    status as (typeof steps)[number]
  );
}

export default function ApplicationStatusPage() {
  const { language } =
    useLanguage();

  const hi =
    language === "hi";

  const [applicationId, setApplicationId] =
    useState("");

  const [application, setApplication] =
    useState<Application | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleSearch(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setApplication(null);

    const id =
      applicationId
        .trim()
        .toUpperCase();

    if (!id) {
      setError(
        hi
          ? "Application ID दर्ज करें।"
          : "Please enter your Application ID."
      );

      return;
    }

    try {
      setLoading(true);

      const response =
        await fetch(
          `/api/assistance/status?applicationId=${encodeURIComponent(id)}`,
          {
            cache: "no-store",
          }
        );

      const result =
        await response.json();

      if (
        response.status === 401
      ) {
        window.location.href =
          "/login";
        return;
      }

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            (hi
              ? "आवेदन नहीं मिला।"
              : "Application not found.")
        );
      }

      setApplication(
        result.application
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : hi
            ? "स्थिति देखने में समस्या हुई।"
            : "Unable to check status."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      lang={hi ? "hi" : "en"}
      className="min-h-screen bg-[#F4FAF9] text-[#163447]"
    >
      {/* TOP */}

      <div className="bg-[#063B4A] text-white">

        <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <Accessibility size={17} />

            <span>
              {hi
                ? "आपके आवेदन की जानकारी"
                : "Your application information"}
            </span>
          </div>

          <LanguageToggle />

        </div>

      </div>

      {/* HEADER */}

      <header className="border-b border-[#DCEBEA] bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <a
            href="/dashboard"
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07838C] text-white">
              <Accessibility size={24} />
            </div>

            <div>

              <p className="text-[8px] font-black uppercase tracking-[0.24em] text-[#07838C]">
                Anand Jivan Foundation Trust
              </p>

              <p className="text-base font-black text-[#12384A] sm:text-lg">
                {hi
                  ? "दिव्यांग सहायता पोर्टल"
                  : "Divyang Assistance Portal"}
              </p>

            </div>

          </a>

          <a
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-black text-[#087F8C] hover:bg-[#EEF7F7]"
          >
            <ArrowLeft size={15} />

            {hi
              ? "डैशबोर्ड"
              : "Dashboard"}
          </a>

        </div>

      </header>

      {/* CONTENT */}

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

        <div className="mx-auto max-w-5xl">

          {/* TITLE */}

          <div className="mb-7">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F6F4] text-[#087F8C]">
                <FileSearch size={24} />
              </div>

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#087F8C]">
                  {hi
                    ? "आवेदन ट्रैक करें"
                    : "Track Application"}
                </p>

                <h1 className="text-2xl font-black sm:text-3xl">
                  {hi
                    ? "अपने आवेदन की स्थिति देखें"
                    : "Check your application status"}
                </h1>

              </div>

            </div>

            <p className="mt-3 text-sm leading-6 text-[#71848F]">
              {hi
                ? "अपना Application ID दर्ज करें और अपने आवेदन की वर्तमान स्थिति देखें।"
                : "Enter your Application ID to see the current status of your application."}
            </p>

          </div>

          {/* SEARCH */}

          <div className="rounded-[24px] border border-[#DCE9E9] bg-white p-5 shadow-sm sm:p-7">

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-3 sm:flex-row"
            >

              <div className="relative flex-1">

                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                />

                <input
                  type="text"
                  value={applicationId}
                  onChange={(e) =>
                    setApplicationId(
                      e.target.value
                        .toUpperCase()
                    )
                  }
                  placeholder="AJFT-DIV-2026-XXXXXXXX"
                  className="h-12 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-11 pr-4 text-sm font-bold uppercase tracking-wide outline-none focus:border-[#087F8C] focus:ring-4 focus:ring-[#087F8C]/10"
                />

              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-7 text-sm font-black text-white hover:bg-[#066F79] disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />

                    {hi
                      ? "देख रहे हैं..."
                      : "Checking..."}
                  </>
                ) : (
                  <>
                    {hi
                      ? "स्थिति देखें"
                      : "Check Status"}

                    <ArrowRight
                      size={17}
                    />
                  </>
                )}

              </button>

            </form>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                {error}
              </div>
            )}

          </div>

          {/* RESULT */}

          {application && (
            <div className="mt-6 space-y-5">

              {/* SUMMARY */}

              <div className="rounded-[24px] border border-[#DCE9E9] bg-white p-5 shadow-sm sm:p-7">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#8999A2]">
                      {hi
                        ? "Application ID"
                        : "Application ID"}
                    </p>

                    <p className="mt-1 break-all text-lg font-black tracking-wide text-[#087F8C]">
                      {application.applicationId}
                    </p>

                  </div>

                  <StatusBadge
                    status={
                      application.status
                    }
                    hi={hi}
                  />

                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                  <Info
                    label={
                      hi
                        ? "नाम"
                        : "Name"
                    }
                    value={
                      application.fullName
                    }
                  />

                  <Info
                    label={
                      hi
                        ? "सहायता"
                        : "Assistance"
                    }
                    value={
                      application.assistanceType
                    }
                  />

                  <Info
                    label={
                      hi
                        ? "जिला"
                        : "District"
                    }
                    value={
                      application.district
                    }
                  />

                  <Info
                    label={
                      hi
                        ? "राज्य"
                        : "State"
                    }
                    value={
                      application.state
                    }
                  />

                </div>

              </div>

              {/* TIMELINE */}

              <div className="rounded-[24px] border border-[#DCE9E9] bg-white p-5 shadow-sm sm:p-7">

                <div className="flex items-center gap-3">

                  <HeartHandshake
                    size={20}
                    className="text-[#087F8C]"
                  />

                  <h2 className="text-lg font-black">
                    {hi
                      ? "आवेदन की प्रगति"
                      : "Application Progress"}
                  </h2>

                </div>

                {application.status ===
                "REJECTED" ? (
                  <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">

                    <div className="flex items-start gap-3">

                      <XCircle
                        size={22}
                        className="shrink-0 text-red-600"
                      />

                      <div>

                        <p className="text-sm font-black text-red-700">
                          {hi
                            ? "आवेदन अस्वीकृत"
                            : "Application Rejected"}
                        </p>

                        {application.adminNote && (
                          <p className="mt-2 text-xs leading-5 text-red-700/80">
                            {application.adminNote}
                          </p>
                        )}

                      </div>

                    </div>

                  </div>
                ) : (
                  <div className="mt-7">

                    <div className="hidden items-center sm:flex">

                      {steps.map(
                        (
                          step,
                          index
                        ) => {
                          const current =
                            statusIndex(
                              application.status
                            );

                          const done =
                            index <=
                            current;

                          return (
                            <div
                              key={step}
                              className="flex flex-1 items-center"
                            >

                              <div className="flex flex-col items-center">

                                <div
                                  className={`flex h-11 w-11 items-center justify-center rounded-full ${
                                    done
                                      ? "bg-[#087F8C] text-white"
                                      : "bg-[#EDF3F3] text-[#9AABB3]"
                                  }`}
                                >
                                  {done ? (
                                    <CheckCircle2
                                      size={21}
                                    />
                                  ) : (
                                    <Clock3
                                      size={20}
                                    />
                                  )}
                                </div>

                                <p className="mt-2 text-center text-[9px] font-black text-[#637681]">
                                  {getStatusLabel(
                                    step,
                                    hi
                                  )}
                                </p>

                              </div>

                              {index <
                                steps.length -
                                  1 && (
                                <div
                                  className={`mx-2 h-1 flex-1 rounded ${
                                    index <
                                    current
                                      ? "bg-[#087F8C]"
                                      : "bg-[#E5EEEE]"
                                  }`}
                                />
                              )}

                            </div>
                          );
                        }
                      )}

                    </div>

                    <div className="space-y-3 sm:hidden">

                      {steps.map(
                        (
                          step,
                          index
                        ) => {
                          const current =
                            statusIndex(
                              application.status
                            );

                          const done =
                            index <=
                            current;

                          return (
                            <div
                              key={step}
                              className={`flex items-center gap-3 rounded-xl p-3 ${
                                done
                                  ? "bg-[#EDF8F6]"
                                  : "bg-[#F7FAFA]"
                              }`}
                            >

                              <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                                  done
                                    ? "bg-[#087F8C] text-white"
                                    : "bg-[#E8EEEE] text-[#9AABB3]"
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2
                                    size={17}
                                  />
                                ) : (
                                  <Clock3
                                    size={17}
                                  />
                                )}
                              </div>

                              <span className="text-xs font-black">
                                {getStatusLabel(
                                  step,
                                  hi
                                )}
                              </span>

                            </div>
                          );
                        }
                      )}

                    </div>

                  </div>
                )}

              </div>

              {/* NOTE */}

              {application.adminNote && (
                <div className="rounded-[24px] border border-[#DCE9E9] bg-white p-5 shadow-sm sm:p-7">

                  <div className="flex items-start gap-3">

                    <ShieldCheck
                      size={21}
                      className="mt-0.5 text-[#087F8C]"
                    />

                    <div>

                      <h2 className="text-sm font-black">
                        {hi
                          ? "टीम की टिप्पणी"
                          : "Team Note"}
                      </h2>

                      <p className="mt-2 text-xs leading-6 text-[#71848F]">
                        {application.adminNote}
                      </p>

                    </div>

                  </div>

                </div>
              )}

            </div>
          )}

        </div>

      </section>

      <footer className="border-t border-[#DCE9E9] bg-white">

        <div className="mx-auto flex max-w-7xl justify-between px-4 py-5 text-[9px] text-[#91A0A8] sm:px-6 lg:px-8">

          <span>
            © {new Date().getFullYear()} Anand Jivan Foundation Trust
          </span>

          <span>
            {hi
              ? "सम्मान • सहायता • अवसर"
              : "Dignity • Support • Opportunity"}
          </span>

        </div>

      </footer>

    </main>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-[#F5F9F9] p-3">
      <p className="text-[9px] font-bold uppercase text-[#91A0A8]">
        {label}
      </p>

      <p className="mt-1 text-xs font-bold text-[#526875]">
        {value || "—"}
      </p>
    </div>
  );
}

function StatusBadge({
  status,
  hi,
}: {
  status: Application["status"];
  hi: boolean;
}) {
  const rejected =
    status === "REJECTED";

  const completed =
    status === "COMPLETED";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black ${
        rejected
          ? "bg-red-50 text-red-700"
          : completed
            ? "bg-emerald-50 text-emerald-700"
            : "bg-[#E7F6F5] text-[#087F8C]"
      }`}
    >
      {rejected ? (
        <XCircle size={15} />
      ) : (
        <CheckCircle2 size={15} />
      )}

      {getStatusLabel(
        status,
        hi
      )}
    </div>
  );
}

function getStatusLabel(
  status: string,
  hi: boolean
) {
  const labels: Record<
    string,
    [string, string]
  > = {
    SUBMITTED: [
      "आवेदन प्राप्त",
      "Submitted",
    ],
    UNDER_REVIEW: [
      "समीक्षा में",
      "Under Review",
    ],
    APPROVED: [
      "स्वीकृत",
      "Approved",
    ],
    REJECTED: [
      "अस्वीकृत",
      "Rejected",
    ],
    COMPLETED: [
      "पूरा हुआ",
      "Completed",
    ],
  };

  return (
    labels[status]?.[
      hi ? 0 : 1
    ] || status
  );
}