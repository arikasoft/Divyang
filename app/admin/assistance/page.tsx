"use client";

import {
  Accessibility,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  Filter,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  X,
  XCircle,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

type Status =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "COMPLETED";

type Application = {
  _id?: string;

  applicationId: string;

  userId: string;

  fullName: string;
  email: string;
  phone: string;

  dateOfBirth: string;
  gender: string;

  disabilityType: string;
  disabilityPercentage: string;

  address: string;
  village: string;
  district: string;
  state: string;
  pincode: string;

  assistanceType: string;

  description: string;

  status: Status;

  adminNote: string;

  createdAt: string;
  updatedAt: string;
};

type Counts = {
  total: number;
  submitted: number;
  underReview: number;
  approved: number;
  rejected: number;
  completed: number;
};

const emptyCounts: Counts = {
  total: 0,
  submitted: 0,
  underReview: 0,
  approved: 0,
  rejected: 0,
  completed: 0,
};

const statusOptions: {
  value: Status | "";
  label: string;
}[] = [
  {
    value: "",
    label: "All Applications",
  },
  {
    value: "SUBMITTED",
    label: "Submitted",
  },
  {
    value: "UNDER_REVIEW",
    label: "Under Review",
  },
  {
    value: "APPROVED",
    label: "Approved",
  },
  {
    value: "REJECTED",
    label: "Rejected",
  },
  {
    value: "COMPLETED",
    label: "Completed",
  },
];

export default function AdminAssistancePage() {
  const [applications, setApplications] =
    useState<Application[]>([]);

  const [counts, setCounts] =
    useState<Counts>(emptyCounts);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState<Status | "">("");

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [selected, setSelected] =
    useState<Application | null>(null);

  const [saving, setSaving] =
    useState(false);

  const [note, setNote] =
    useState("");

  /*
   * ==========================================================
   * LOAD APPLICATIONS
   * ==========================================================
   */

  const loadApplications =
    useCallback(
      async (
        showRefresh = false
      ) => {
        try {
          if (showRefresh) {
            setRefreshing(true);
          } else {
            setLoading(true);
          }

          setError("");

          const params =
            new URLSearchParams();

          if (search.trim()) {
            params.set(
              "search",
              search.trim()
            );
          }

          if (statusFilter) {
            params.set(
              "status",
              statusFilter
            );
          }

          const response =
            await fetch(
              `/api/admin/assistance?${params.toString()}`,
              {
                cache: "no-store",
              }
            );

          const result =
            await response.json();

          if (
            response.status === 401 ||
            response.status === 403
          ) {
            window.location.href =
              "/admin/login";
            return;
          }

          if (
            !response.ok ||
            !result.success
          ) {
            throw new Error(
              result.message ||
                "Unable to load applications."
            );
          }

          setApplications(
            result.applications || []
          );

          setCounts(
            result.counts ||
              emptyCounts
          );
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load applications."
          );
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      },
      [
        search,
        statusFilter,
      ]
    );

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  /*
   * ==========================================================
   * UPDATE STATUS
   * ==========================================================
   */

  async function updateStatus(
    applicationId: string,
    status: Status
  ) {
    try {
      setSaving(true);
      setError("");

      const response =
        await fetch(
          "/api/admin/assistance",
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              applicationId,
              status,
              adminNote:
                note.trim(),
            }),
          }
        );

      const result =
        await response.json();

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        window.location.href =
          "/admin/login";
        return;
      }

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            "Unable to update application."
        );
      }

      setSelected(
        result.application
      );

      setNote(
        result.application.adminNote ||
          ""
      );

      await loadApplications(
        true
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update application."
      );
    } finally {
      setSaving(false);
    }
  }

  /*
   * ==========================================================
   * OPEN APPLICATION
   * ==========================================================
   */

  function openApplication(
    application: Application
  ) {
    setSelected(application);

    setNote(
      application.adminNote || ""
    );

    setError("");
  }

  /*
   * ==========================================================
   * FILTERED RESULT
   * ==========================================================
   */

  const visibleApplications =
    useMemo(() => {
      return applications;
    }, [applications]);

  return (
    <main className="min-h-screen bg-[#F5F8FA] text-[#163447]">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="sticky top-0 z-30 border-b border-[#DDE7EA] bg-white/95 backdrop-blur">

        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#087F8C] text-white shadow-sm">
              <Accessibility size={23} />
            </div>

            <div>

              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#087F8C]">
                Anand Jivan Foundation Trust
              </p>

              <h1 className="text-lg font-black text-[#14384A]">
                Divyang Assistance Management
              </h1>

            </div>

          </div>

          <div className="flex items-center gap-2">

            <a
              href="/admin"
              className="hidden rounded-lg px-3 py-2 text-xs font-bold text-[#58707C] hover:bg-[#F1F6F6] sm:block"
            >
              Admin Dashboard
            </a>

            <button
              type="button"
              onClick={() =>
                loadApplications(true)
              }
              disabled={refreshing}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D8E5E8] bg-white px-3 text-xs font-black text-[#087F8C] hover:bg-[#F2F8F8] disabled:opacity-60"
            >

              <RefreshCw
                size={15}
                className={
                  refreshing
                    ? "animate-spin"
                    : ""
                }
              />

              <span className="hidden sm:inline">
                Refresh
              </span>

            </button>

          </div>

        </div>

      </header>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">

        {/* TITLE */}

        <div className="mb-6">

          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#087F8C]">
            Beneficiary Services
          </p>

          <h2 className="mt-1 text-2xl font-black text-[#14384A] sm:text-3xl">
            Divyang Applications
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-[#71848F]">
            Review, process and manage assistance applications from one place.
          </p>

        </div>

        {/* ===================================================
            STAT CARDS
        =================================================== */}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          <StatCard
            label="Total"
            value={counts.total}
            icon={
              <FileText size={19} />
            }
            active={
              statusFilter === ""
            }
            onClick={() =>
              setStatusFilter("")
            }
          />

          <StatCard
            label="Submitted"
            value={counts.submitted}
            icon={
              <Clock3 size={19} />
            }
            active={
              statusFilter ===
              "SUBMITTED"
            }
            onClick={() =>
              setStatusFilter(
                "SUBMITTED"
              )
            }
          />

          <StatCard
            label="Under Review"
            value={
              counts.underReview
            }
            icon={
              <Eye size={19} />
            }
            active={
              statusFilter ===
              "UNDER_REVIEW"
            }
            onClick={() =>
              setStatusFilter(
                "UNDER_REVIEW"
              )
            }
          />

          <StatCard
            label="Approved"
            value={counts.approved}
            icon={
              <CheckCircle2 size={19} />
            }
            active={
              statusFilter ===
              "APPROVED"
            }
            onClick={() =>
              setStatusFilter(
                "APPROVED"
              )
            }
          />

          <StatCard
            label="Rejected"
            value={counts.rejected}
            icon={
              <XCircle size={19} />
            }
            active={
              statusFilter ===
              "REJECTED"
            }
            onClick={() =>
              setStatusFilter(
                "REJECTED"
              )
            }
          />

          <StatCard
            label="Completed"
            value={counts.completed}
            icon={
              <ShieldCheck size={19} />
            }
            active={
              statusFilter ===
              "COMPLETED"
            }
            onClick={() =>
              setStatusFilter(
                "COMPLETED"
              )
            }
          />

        </div>

        {/* ===================================================
            SEARCH
        =================================================== */}

        <div className="mt-6 rounded-2xl border border-[#DDE8EA] bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 lg:flex-row">

            <div className="relative flex-1">

              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#91A3AB]"
              />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key ===
                    "Enter"
                  ) {
                    loadApplications();
                  }
                }}
                placeholder="Search Application ID, name, mobile or district..."
                className="h-11 w-full rounded-xl border border-[#D9E5E8] bg-[#FBFDFD] pl-10 pr-4 text-sm outline-none focus:border-[#087F8C] focus:ring-4 focus:ring-[#087F8C]/10"
              />

            </div>

            <div className="relative">

              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#91A3AB]"
              />

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as
                      | Status
                      | ""
                  )
                }
                className="h-11 min-w-[190px] rounded-xl border border-[#D9E5E8] bg-white pl-9 pr-8 text-sm font-bold outline-none focus:border-[#087F8C]"
              >

                {statusOptions.map(
                  (option) => (
                    <option
                      key={
                        option.value
                      }
                      value={
                        option.value
                      }
                    >
                      {option.label}
                    </option>
                  )
                )}

              </select>

            </div>

            <button
              type="button"
              onClick={() =>
                loadApplications()
              }
              className="h-11 rounded-xl bg-[#087F8C] px-6 text-xs font-black text-white hover:bg-[#066F79]"
            >
              Search
            </button>

          </div>

        </div>

        {/* ERROR */}

        {error && (
          <div className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">

            <span>{error}</span>

            <button
              type="button"
              onClick={() =>
                setError("")
              }
            >
              <X size={15} />
            </button>

          </div>
        )}

        {/* ===================================================
            TABLE
        =================================================== */}

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#DDE8EA] bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-[#E5ECEE] px-4 py-4">

            <div>

              <h3 className="text-sm font-black text-[#14384A]">
                Applications
              </h3>

              <p className="mt-0.5 text-[10px] text-[#8999A2]">
                {visibleApplications.length} records
              </p>

            </div>

          </div>

          {loading ? (
            <LoadingState />
          ) : visibleApplications.length ===
            0 ? (
            <EmptyState />
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[1050px] border-collapse">

                <thead>

                  <tr className="bg-[#F7FAFA] text-left">

                    <Th>
                      Application
                    </Th>

                    <Th>
                      Applicant
                    </Th>

                    <Th>
                      Assistance
                    </Th>

                    <Th>
                      Location
                    </Th>

                    <Th>
                      Date
                    </Th>

                    <Th>
                      Status
                    </Th>

                    <Th>
                      Action
                    </Th>

                  </tr>

                </thead>

                <tbody>

                  {visibleApplications.map(
                    (application) => (
                      <tr
                        key={
                          application.applicationId
                        }
                        className="border-t border-[#EDF1F2] hover:bg-[#FAFCFC]"
                      >

                        <td className="px-4 py-4">

                          <p className="text-xs font-black text-[#087F8C]">
                            {
                              application.applicationId
                            }
                          </p>

                          <p className="mt-1 text-[10px] text-[#8A9AA2]">
                            {application.email}
                          </p>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2">

                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF5F5] text-[#087F8C]">
                              <UserRound
                                size={15}
                              />
                            </div>

                            <div>

                              <p className="text-xs font-black text-[#334F5D]">
                                {
                                  application.fullName
                                }
                              </p>

                              <p className="mt-0.5 text-[10px] text-[#8A9AA2]">
                                {
                                  application.phone
                                }
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="px-4 py-4">

                          <p className="text-xs font-bold text-[#4E6571]">
                            {
                              application.assistanceType
                            }
                          </p>

                          <p className="mt-1 text-[10px] text-[#94A2A9]">
                            {
                              application.disabilityType
                            }
                          </p>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-start gap-1.5">

                            <MapPin
                              size={14}
                              className="mt-0.5 shrink-0 text-[#087F8C]"
                            />

                            <div>

                              <p className="text-xs font-bold">
                                {
                                  application.district
                                }
                              </p>

                              <p className="text-[10px] text-[#8999A2]">
                                {
                                  application.state
                                }
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="px-4 py-4 text-[11px] font-semibold text-[#71848F]">

                          {formatDate(
                            application.createdAt
                          )}

                        </td>

                        <td className="px-4 py-4">

                          <StatusBadge
                            status={
                              application.status
                            }
                          />

                        </td>

                        <td className="px-4 py-4">

                          <button
                            type="button"
                            onClick={() =>
                              openApplication(
                                application
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6E5E7] px-3 py-2 text-[10px] font-black text-[#087F8C] hover:bg-[#EEF7F7]"
                          >

                            <Eye
                              size={14}
                            />

                            View

                          </button>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>

      {/* =====================================================
          DETAIL MODAL
      ===================================================== */}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B36]/60 p-3 backdrop-blur-sm sm:p-6">

          <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-[#E1E9EB] px-5 py-4">

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#087F8C]">
                  Application
                </p>

                <h3 className="mt-1 text-base font-black text-[#14384A]">
                  {
                    selected.applicationId
                  }
                </h3>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelected(null)
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F6F6] text-[#607781] hover:bg-[#E9F0F0]"
              >
                <X size={18} />
              </button>

            </div>

            {/* MODAL BODY */}

            <div className="overflow-y-auto p-5 sm:p-6">

              <div className="grid gap-4 lg:grid-cols-2">

                <DetailCard title="Applicant Information">

                  <DetailRow
                    label="Full Name"
                    value={
                      selected.fullName
                    }
                  />

                  <DetailRow
                    label="Email"
                    value={
                      selected.email
                    }
                  />

                  <DetailRow
                    label="Mobile"
                    value={
                      selected.phone
                    }
                  />

                  <DetailRow
                    label="Date of Birth"
                    value={
                      selected.dateOfBirth ||
                      "—"
                    }
                  />

                  <DetailRow
                    label="Gender"
                    value={
                      selected.gender ||
                      "—"
                    }
                  />

                </DetailCard>

                <DetailCard title="Disability & Assistance">

                  <DetailRow
                    label="Disability"
                    value={
                      selected.disabilityType
                    }
                  />

                  <DetailRow
                    label="Percentage"
                    value={
                      selected.disabilityPercentage ||
                      "—"
                    }
                  />

                  <DetailRow
                    label="Assistance"
                    value={
                      selected.assistanceType
                    }
                  />

                  <DetailRow
                    label="Status"
                    value={
                      selected.status
                    }
                  />

                </DetailCard>

                <DetailCard title="Address">

                  <DetailRow
                    label="Address"
                    value={
                      selected.address
                    }
                  />

                  <DetailRow
                    label="Village / City"
                    value={
                      selected.village ||
                      "—"
                    }
                  />

                  <DetailRow
                    label="District"
                    value={
                      selected.district
                    }
                  />

                  <DetailRow
                    label="State"
                    value={
                      selected.state
                    }
                  />

                  <DetailRow
                    label="PIN Code"
                    value={
                      selected.pincode
                    }
                  />

                </DetailCard>

                <DetailCard title="Requirement">

                  <p className="text-sm leading-6 text-[#526975]">
                    {
                      selected.description
                    }
                  </p>

                </DetailCard>

              </div>

              {/* ADMIN NOTE */}

              <div className="mt-5 rounded-xl border border-[#DDE8EA] bg-[#F9FBFB] p-4">

                <label
                  htmlFor="adminNote"
                  className="mb-2 block text-xs font-black text-[#405A66]"
                >
                  Admin Note
                </label>

                <textarea
                  id="adminNote"
                  value={note}
                  onChange={(e) =>
                    setNote(
                      e.target.value
                    )
                  }
                  rows={4}
                  placeholder="Add an internal note or communication..."
                  className="w-full resize-none rounded-xl border border-[#D8E5E8] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#087F8C] focus:ring-4 focus:ring-[#087F8C]/10"
                />

              </div>

            </div>

            {/* MODAL ACTIONS */}

            <div className="border-t border-[#E1E9EB] bg-[#FBFDFD] px-5 py-4">

              <div className="flex flex-wrap items-center justify-end gap-2">

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateStatus(
                      selected.applicationId,
                      "UNDER_REVIEW"
                    )
                  }
                  className="rounded-lg border border-[#D9E5E7] bg-white px-4 py-2.5 text-[10px] font-black text-[#45636F] hover:bg-[#F2F7F7] disabled:opacity-50"
                >
                  Under Review
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateStatus(
                      selected.applicationId,
                      "APPROVED"
                    )
                  }
                  className="rounded-lg bg-[#087F8C] px-4 py-2.5 text-[10px] font-black text-white hover:bg-[#066F79] disabled:opacity-50"
                >
                  Approve
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateStatus(
                      selected.applicationId,
                      "REJECTED"
                    )
                  }
                  className="rounded-lg bg-[#B33A3A] px-4 py-2.5 text-[10px] font-black text-white hover:bg-[#992F2F] disabled:opacity-50"
                >
                  Reject
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateStatus(
                      selected.applicationId,
                      "COMPLETED"
                    )
                  }
                  className="rounded-lg bg-[#315D46] px-4 py-2.5 text-[10px] font-black text-white hover:bg-[#274D39] disabled:opacity-50"
                >
                  Complete
                </button>

                {saving && (
                  <Loader2
                    size={17}
                    className="animate-spin text-[#087F8C]"
                  />
                )}

              </div>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}

/*
 * ============================================================
 * STAT CARD
 * ============================================================
 */

function StatCard({
  label,
  value,
  icon,
  active,
  onClick,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left shadow-sm transition ${
        active
          ? "border-[#087F8C] bg-[#F0F9F8]"
          : "border-[#DDE8EA] bg-white hover:border-[#BFD8DA]"
      }`}
    >

      <div className="flex items-center justify-between">

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
            active
              ? "bg-[#087F8C] text-white"
              : "bg-[#EDF5F5] text-[#087F8C]"
          }`}
        >
          {icon}
        </div>

        <span className="text-2xl font-black text-[#173D4E]">
          {value}
        </span>

      </div>

      <p className="mt-3 text-[10px] font-black uppercase tracking-wide text-[#778B95]">
        {label}
      </p>

    </button>
  );
}

/*
 * ============================================================
 * STATUS BADGE
 * ============================================================
 */

function StatusBadge({
  status,
}: {
  status: Status;
}) {
  const config: Record<
    Status,
    {
      label: string;
      className: string;
    }
  > = {
    SUBMITTED: {
      label: "Submitted",
      className:
        "bg-[#EAF6F7] text-[#087F8C]",
    },

    UNDER_REVIEW: {
      label: "Under Review",
      className:
        "bg-[#FFF5DF] text-[#A46A08]",
    },

    APPROVED: {
      label: "Approved",
      className:
        "bg-[#EAF7EF] text-[#28734A]",
    },

    REJECTED: {
      label: "Rejected",
      className:
        "bg-[#FDECEC] text-[#B33A3A]",
    },

    COMPLETED: {
      label: "Completed",
      className:
        "bg-[#E9F4ED] text-[#315D46]",
    },
  };

  const item =
    config[status];

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1.5 text-[9px] font-black ${item.className}`}
    >
      {item.label}
    </span>
  );
}

/*
 * ============================================================
 * DETAIL CARD
 * ============================================================
 */

function DetailCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#DDE8EA] bg-white p-4">

      <h4 className="mb-4 text-xs font-black text-[#14384A]">
        {title}
      </h4>

      <div className="space-y-3">
        {children}
      </div>

    </div>
  );
}

/*
 * ============================================================
 * DETAIL ROW
 * ============================================================
 */

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-4 border-b border-[#EEF2F3] pb-2 last:border-0 last:pb-0">

      <span className="w-28 shrink-0 text-[10px] font-bold text-[#91A0A8]">
        {label}
      </span>

      <span className="text-xs font-semibold text-[#526975]">
        {value || "—"}
      </span>

    </div>
  );
}

/*
 * ============================================================
 * TABLE HEADER
 * ============================================================
 */

function Th({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wide text-[#7B8D96]">
      {children}
    </th>
  );
}

/*
 * ============================================================
 * LOADING
 * ============================================================
 */

function LoadingState() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">

      <div className="text-center">

        <Loader2
          size={30}
          className="mx-auto animate-spin text-[#087F8C]"
        />

        <p className="mt-3 text-xs font-bold text-[#7D9099]">
          Loading applications...
        </p>

      </div>

    </div>
  );
}

/*
 * ============================================================
 * EMPTY
 * ============================================================
 */

function EmptyState() {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF5F5] text-[#087F8C]">
        <FileText size={25} />
      </div>

      <h3 className="mt-4 text-sm font-black text-[#425D68]">
        No applications found
      </h3>

      <p className="mt-1 max-w-sm text-xs text-[#8999A2]">
        Try changing the search text or status filter.
      </p>

    </div>
  );
}

/*
 * ============================================================
 * DATE
 * ============================================================
 */

function formatDate(
  value: string
) {
  if (!value) {
    return "—";
  }

  try {
    return new Intl.DateTimeFormat(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    ).format(new Date(value));
  } catch {
    return "—";
  }
}