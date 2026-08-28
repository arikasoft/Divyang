"use client";

import {
  Accessibility,
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  ShieldCheck,
  Users,
  WalletCards,
  X,
} from "lucide-react";

import {
  ReactNode,
  useEffect,
  useState,
} from "react";

type Stats = {
  users: number;
  divyang: number;
  internship: number;
  careers: number;
  donations: number;
  health: number;
};

const initialStats: Stats = {
  users: 0,
  divyang: 0,
  internship: 0,
  careers: 0,
  donations: 0,
  health: 0,
};

type Module = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  count: number;
};

export default function AdminDashboard() {
  const [stats, setStats] =
    useState<Stats>(initialStats);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [error, setError] =
    useState("");

  /*
   * ==========================================================
   * LOAD DASHBOARD STATS
   * ==========================================================
   */

  async function loadStats(
    refresh = false
  ) {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response =
        await fetch(
          "/api/admin/analytics",
          {
            cache: "no-store",
            headers: {
              Accept:
                "application/json",
            },
          }
        );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        window.location.href =
          "/admin/login";
        return;
      }

      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      /*
       * Prevent:
       * Unexpected token '<'
       */

      if (
        !contentType.includes(
          "application/json"
        )
      ) {
        console.error(
          "Analytics API returned non-JSON:",
          response.status,
          contentType
        );

        setStats(initialStats);

        return;
      }

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result?.message ||
            "Unable to load dashboard."
        );
      }

      const data =
        result?.data ||
        result?.analytics ||
        result ||
        {};

      setStats({
        users: Number(
          data.users ??
            data.totalUsers ??
            0
        ),

        divyang: Number(
          data.divyang ??
            data.divyangApplications ??
            data.assistanceApplications ??
            0
        ),

        internship: Number(
          data.internship ??
            data.internships ??
            data.internshipApplications ??
            0
        ),

        careers: Number(
          data.careers ??
            data.careerApplications ??
            0
        ),

        donations: Number(
          data.donations ??
            data.totalDonations ??
            0
        ),

        health: Number(
          data.health ??
            data.healthHelp ??
            data.healthRequests ??
            0
        ),
      });
    } catch (err) {
      console.error(
        "ADMIN DASHBOARD ERROR:",
        err
      );

      setStats(initialStats);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  /*
   * ==========================================================
   * MODULES
   * ==========================================================
   */

  const modules: Module[] = [
    {
      title: "Divyang Assistance",
      description:
        "Manage disability assistance applications and beneficiary support.",
      href: "/admin/assistance",
      icon: (
        <Accessibility size={24} />
      ),
      count: stats.divyang,
    },

    {
      title: "Internship",
      description:
        "Manage internship applications, candidates and certificates.",
      href: "/admin/internship",
      icon: (
        <GraduationCap size={24} />
      ),
      count: stats.internship,
    },

    {
      title: "Careers",
      description:
        "Review job applications and manage recruitment workflow.",
      href: "/admin/careers",
      icon: (
        <BriefcaseBusiness size={24} />
      ),
      count: stats.careers,
    },

    {
      title: "Donations",
      description:
        "Manage donations, payments, receipts and donor information.",
      href: "/admin/donations",
      icon: (
        <WalletCards size={24} />
      ),
      count: stats.donations,
    },

    {
      title: "Health Help",
      description:
        "Review and process health assistance requests.",
      href: "/admin/health-help",
      icon: (
        <HeartHandshake size={24} />
      ),
      count: stats.health,
    },

    {
      title: "Analytics",
      description:
        "View portal activity, statistics and performance.",
      href: "/admin/analytics",
      icon: (
        <LayoutDashboard size={24} />
      ),
      count: 0,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F7FF] text-[#18233A]">

      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[275px] border-r border-[#E4E7F2] bg-white shadow-[4px_0_25px_rgba(30,41,80,0.06)] transition-transform duration-300 ${
          mobileMenu
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        {/* LOGO */}

        <div className="flex h-[82px] items-center justify-between border-b border-[#EEF0F6] px-5">

          <a
            href="/admin"
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3157D5] to-[#7048E8] text-white shadow-lg shadow-[#3157D5]/20">
              <ShieldCheck size={23} />
            </div>

            <div>

              <p className="text-[8px] font-black uppercase tracking-[0.24em] text-[#3157D5]">
                AJFT
              </p>

              <p className="text-sm font-black text-[#1B2742]">
                Admin Portal
              </p>

            </div>

          </a>

          <button
            type="button"
            onClick={() =>
              setMobileMenu(false)
            }
            className="rounded-lg p-2 text-[#7A849B] hover:bg-[#F4F5FA] lg:hidden"
          >
            <X size={19} />
          </button>

        </div>

        {/* NAVIGATION */}

        <div className="px-4 py-5">

          <p className="mb-3 px-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#9AA3B7]">
            Main Menu
          </p>

          <nav className="space-y-1">

            <SidebarLink
              href="/admin"
              label="Overview"
              icon={
                <LayoutDashboard
                  size={18}
                />
              }
              active
            />

            <SidebarLink
              href="/admin/assistance"
              label="Divyang Assistance"
              icon={
                <Accessibility
                  size={18}
                />
              }
            />

            <SidebarLink
              href="/admin/internship"
              label="Internship"
              icon={
                <GraduationCap
                  size={18}
                />
              }
            />

            <SidebarLink
              href="/admin/careers"
              label="Careers"
              icon={
                <BriefcaseBusiness
                  size={18}
                />
              }
            />

            <SidebarLink
              href="/admin/donations"
              label="Donations"
              icon={
                <WalletCards
                  size={18}
                />
              }
            />

            <SidebarLink
              href="/admin/health-help"
              label="Health Help"
              icon={
                <HeartHandshake
                  size={18}
                />
              }
            />

            <SidebarLink
              href="/admin/analytics"
              label="Analytics"
              icon={
                <LayoutDashboard
                  size={18}
                />
              }
            />

          </nav>

        </div>

        {/* SIDEBAR BOTTOM */}

        <div className="absolute bottom-0 left-0 right-0 border-t border-[#EEF0F6] p-4">

          <a
            href="/"
            target="_blank"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-[#68738B] hover:bg-[#F4F6FC] hover:text-[#3157D5]"
          >

            <ArrowRight size={17} />

            View Website

          </a>

          <a
            href="/admin/login"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-[#68738B] hover:bg-[#FFF1F2] hover:text-[#C43D4B]"
          >

            <LogOut size={17} />

            Logout

          </a>

        </div>

      </aside>

      {/* MOBILE OVERLAY */}

      {mobileMenu && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() =>
            setMobileMenu(false)
          }
          className="fixed inset-0 z-40 bg-[#10182D]/40 lg:hidden"
        />
      )}

      {/* ======================================================
          MAIN
      ====================================================== */}

      <div className="lg:pl-[275px]">

        {/* HEADER */}

        <header className="sticky top-0 z-30 border-b border-[#E5E8F1] bg-white/95 backdrop-blur">

          <div className="flex h-[82px] items-center justify-between px-4 sm:px-6 lg:px-8">

            <div className="flex items-center gap-3">

              <button
                type="button"
                onClick={() =>
                  setMobileMenu(true)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E3E6EF] text-[#45516A] lg:hidden"
              >
                <Menu size={20} />
              </button>

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3157D5]">
                  Control Center
                </p>

                <h1 className="text-lg font-black text-[#18233A] sm:text-xl">
                  Admin Dashboard
                </h1>

              </div>

            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() =>
                  loadStats(true)
                }
                disabled={refreshing}
                className="flex h-10 items-center gap-2 rounded-xl border border-[#E1E5EF] bg-white px-3 text-xs font-black text-[#3157D5] hover:bg-[#F5F7FF] disabled:opacity-50"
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

              <div className="hidden items-center gap-2 rounded-xl border border-[#E5E8F1] bg-[#F8F9FD] px-3 py-1.5 sm:flex">

                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#3157D5] to-[#7048E8] text-white">
                  <ShieldCheck
                    size={15}
                  />
                </div>

                <div>

                  <p className="text-[8px] font-black uppercase tracking-wide text-[#9AA3B7]">
                    Role
                  </p>

                  <p className="text-[10px] font-black text-[#37435B]">
                    Administrator
                  </p>

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* ==================================================
            CONTENT
        ================================================== */}

        <section className="px-4 py-6 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-[1450px]">

            {/* HERO */}

            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3157D5] via-[#4D4BD8] to-[#7048E8] p-6 text-white shadow-xl shadow-[#3157D5]/15 sm:p-8">

              {/* decorative circles */}

              <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10" />

              <div className="absolute -bottom-28 right-32 h-72 w-72 rounded-full bg-white/5" />

              <div className="relative">

                <div className="flex items-center gap-2">

                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                    <ShieldCheck
                      size={17}
                    />
                  </div>

                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-white/75">
                    Anand Jivan Foundation Trust
                  </span>

                </div>

                <h2 className="mt-4 text-2xl font-black sm:text-3xl lg:text-4xl">
                  One Login.
                  <br className="sm:hidden" />
                  {" "}
                  Complete Management.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
                  Manage Divyang assistance,
                  internships, careers,
                  donations, health services
                  and analytics from one secure
                  administration center.
                </p>

              </div>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-5 rounded-xl border border-[#FFD6DA] bg-[#FFF5F6] px-4 py-3 text-xs font-bold text-[#B83242]">
                {error}
              </div>
            )}

            {/* =================================================
                STATS
            ================================================= */}

            <div className="mt-6">

              <div className="mb-4">

                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3157D5]">
                  Overview
                </p>

                <h2 className="mt-1 text-xl font-black text-[#18233A]">
                  Portal Statistics
                </h2>

              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <StatCard
                  title="Total Users"
                  value={stats.users}
                  icon={
                    <Users size={21} />
                  }
                  loading={loading}
                  gradient="from-[#3157D5] to-[#4B6DE0]"
                />

                <StatCard
                  title="Divyang Applications"
                  value={stats.divyang}
                  icon={
                    <Accessibility
                      size={21}
                    />
                  }
                  loading={loading}
                  gradient="from-[#7048E8] to-[#885EEB]"
                />

                <StatCard
                  title="Internship Applications"
                  value={stats.internship}
                  icon={
                    <GraduationCap
                      size={21}
                    />
                  }
                  loading={loading}
                  gradient="from-[#0E8F83] to-[#20A99B]"
                />

                <StatCard
                  title="Career Applications"
                  value={stats.careers}
                  icon={
                    <BriefcaseBusiness
                      size={21}
                    />
                  }
                  loading={loading}
                  gradient="from-[#D47B21] to-[#E29A42]"
                />

                <StatCard
                  title="Donations"
                  value={stats.donations}
                  icon={
                    <WalletCards
                      size={21}
                    />
                  }
                  loading={loading}
                  gradient="from-[#C43D65] to-[#D6537A]"
                />

                <StatCard
                  title="Health Requests"
                  value={stats.health}
                  icon={
                    <HeartHandshake
                      size={21}
                    />
                  }
                  loading={loading}
                  gradient="from-[#2879B8] to-[#3E91D0]"
                />

              </div>

            </div>

            {/* =================================================
                SERVICES
            ================================================= */}

            <div className="mt-9">

              <div className="mb-5 flex items-end justify-between">

                <div>

                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3157D5]">
                    Management
                  </p>

                  <h2 className="mt-1 text-xl font-black text-[#18233A]">
                    All Services
                  </h2>

                </div>

                <span className="hidden text-[10px] font-bold text-[#98A1B3] sm:block">
                  6 management modules
                </span>

              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

                {modules.map(
                  (module) => (
                    <ModuleCard
                      key={
                        module.href
                      }
                      module={
                        module
                      }
                    />
                  )
                )}

              </div>

            </div>

            {/* =================================================
                QUICK ACCESS
            ================================================= */}

            <div className="mt-9">

              <div className="mb-5">

                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3157D5]">
                  Quick Access
                </p>

                <h2 className="mt-1 text-xl font-black text-[#18233A]">
                  Frequently Used
                </h2>

              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                <QuickAction
                  href="/admin/assistance"
                  title="Review Divyang"
                  icon={
                    <Accessibility
                      size={19}
                    />
                  }
                />

                <QuickAction
                  href="/admin/internship"
                  title="Review Internship"
                  icon={
                    <GraduationCap
                      size={19}
                    />
                  }
                />

                <QuickAction
                  href="/admin/careers"
                  title="Review Careers"
                  icon={
                    <BriefcaseBusiness
                      size={19}
                    />
                  }
                />

                <QuickAction
                  href="/admin/donations"
                  title="View Donations"
                  icon={
                    <WalletCards
                      size={19}
                    />
                  }
                />

              </div>

            </div>

            {/* =================================================
                SECURITY
            ================================================= */}

            <div className="mt-9 rounded-2xl border border-[#E0E5F0] bg-white p-5 shadow-sm">

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF1FF] text-[#3157D5]">
                  <ShieldCheck
                    size={20}
                  />
                </div>

                <div>

                  <h3 className="text-sm font-black text-[#25324B]">
                    Secure Administration
                  </h3>

                  <p className="mt-1 max-w-3xl text-xs leading-5 text-[#7C879B]">
                    Only authorized administrators
                    should access this control center.
                    Keep your login credentials private
                    and always use the official admin login.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="border-t border-[#E5E8F1] bg-white">

          <div className="mx-auto flex max-w-[1450px] items-center justify-between px-4 py-5 text-[9px] text-[#98A1B3] sm:px-6 lg:px-8">

            <span>
              © {new Date().getFullYear()} Anand Jivan Foundation Trust
            </span>

            <span className="flex items-center gap-1">
              <Settings size={11} />
              AJFT Admin Portal
            </span>

          </div>

        </footer>

      </div>

    </main>
  );
}

/*
 * ============================================================
 * SIDEBAR LINK
 * ============================================================
 */

function SidebarLink({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold transition ${
        active
          ? "bg-gradient-to-r from-[#3157D5] to-[#5A50DE] text-white shadow-md shadow-[#3157D5]/15"
          : "text-[#667189] hover:bg-[#F4F6FC] hover:text-[#3157D5]"
      }`}
    >

      <span
        className={
          active
            ? "text-white"
            : "text-[#8C96A9] group-hover:text-[#3157D5]"
        }
      >
        {icon}
      </span>

      <span className="flex-1">
        {label}
      </span>

      <ChevronRight
        size={14}
        className={
          active
            ? "text-white/70"
            : "text-[#C0C6D2]"
        }
      />

    </a>
  );
}

/*
 * ============================================================
 * STAT CARD
 * ============================================================
 */

function StatCard({
  title,
  value,
  icon,
  loading,
  gradient,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  loading: boolean;
  gradient: string;
}) {
  return (
    <div className="group rounded-2xl border border-[#E2E6F0] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div className="flex items-center justify-between">

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md`}
        >
          {icon}
        </div>

        {loading ? (
          <div className="h-8 w-16 animate-pulse rounded-lg bg-[#EEF1F6]" />
        ) : (
          <span className="text-2xl font-black text-[#1B2742]">
            {value.toLocaleString(
              "en-IN"
            )}
          </span>
        )}

      </div>

      <p className="mt-4 text-[10px] font-black uppercase tracking-wide text-[#8993A6]">
        {title}
      </p>

    </div>
  );
}

/*
 * ============================================================
 * MODULE CARD
 * ============================================================
 */

function ModuleCard({
  module,
}: {
  module: Module;
}) {
  return (
    <a
      href={module.href}
      className="group relative overflow-hidden rounded-2xl border border-[#E2E6F0] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#C8D0EC] hover:shadow-lg"
    >

      <div className="flex items-start justify-between">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF1FF] text-[#3157D5] transition group-hover:bg-[#3157D5] group-hover:text-white">
          {module.icon}
        </div>

        {module.count > 0 && (
          <span className="rounded-full bg-[#EEF1FF] px-2.5 py-1 text-[9px] font-black text-[#3157D5]">
            {module.count.toLocaleString(
              "en-IN"
            )}
          </span>
        )}

      </div>

      <h3 className="mt-5 text-sm font-black text-[#25324B]">
        {module.title}
      </h3>

      <p className="mt-2 min-h-[42px] text-xs leading-5 text-[#808B9E]">
        {module.description}
      </p>

      <div className="mt-5 flex items-center gap-1 text-[10px] font-black text-[#3157D5]">

        Open Management

        <ArrowRight
          size={14}
          className="transition group-hover:translate-x-1"
        />

      </div>

    </a>
  );
}

/*
 * ============================================================
 * QUICK ACTION
 * ============================================================
 */

function QuickAction({
  href,
  icon,
  title,
}: {
  href: string;
  icon: ReactNode;
  title: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-3 rounded-xl border border-[#E1E5EE] bg-white p-4 shadow-sm transition hover:border-[#C7D0EB] hover:bg-[#FAFBFF]"
    >

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF1FF] text-[#3157D5] transition group-hover:bg-[#3157D5] group-hover:text-white">
        {icon}
      </div>

      <span className="text-xs font-black text-[#56627A]">
        {title}
      </span>

      <ArrowRight
        size={14}
        className="ml-auto text-[#A8B0BF] transition group-hover:translate-x-1 group-hover:text-[#3157D5]"
      />

    </a>
  );
}