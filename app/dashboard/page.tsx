"use client";

import {
  Accessibility,
  ArrowRight,
  Bell,
  CheckCircle2,
  FileText,
  HeartHandshake,
  LogOut,
  Search,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { useEffect, useState } from "react";

import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "beneficiary" | "admin";
};

export default function DashboardPage() {
  const { language } =
    useLanguage();

  const hi =
    language === "hi";

  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [loggingOut, setLoggingOut] =
    useState(false);

  useEffect(() => {
    async function loadSession() {
      try {
        const response =
          await fetch(
            "/api/auth/session",
            {
              cache: "no-store",
            }
          );

        const result =
          await response.json();

        if (
          !response.ok ||
          !result.authenticated
        ) {
          window.location.href =
            "/login";
          return;
        }

        setUser(result.user);
      } catch {
        window.location.href =
          "/login";
      } finally {
        setLoading(false);
      }
    }

    loadSession();
  }, []);

  async function logout() {
    try {
      setLoggingOut(true);

      await fetch(
        "/api/auth/logout",
        {
          method: "POST",
        }
      );
    } finally {
      window.location.href =
        "/login";
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4FAF9]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D8EEEE] border-t-[#087F8C]" />

          <p className="mt-4 text-xs font-bold text-[#71848F]">
            {hi
              ? "आपका पोर्टल तैयार हो रहा है..."
              : "Preparing your portal..."}
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main
      lang={hi ? "hi" : "en"}
      className="min-h-screen bg-[#F4FAF9] text-[#163447]"
    >
      {/* =====================================================
          TOP BAR
      ===================================================== */}

      <div className="bg-[#063B4A] text-white">
        <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-[11px] font-semibold sm:text-xs">
            <Accessibility size={17} />

            <span>
              {hi
                ? "आपके लिए सरल और सुलभ सेवाएँ"
                : "Simple and accessible services for you"}
            </span>
          </div>

          <LanguageToggle />

        </div>
      </div>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b border-[#DCEBEA] bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <a
            href="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07838C] text-white">
              <Accessibility size={24} />
            </div>

            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.24em] text-[#07838C] sm:text-[9px]">
                Anand Jivan Foundation Trust
              </p>

              <p className="text-base font-black leading-tight text-[#12384A] sm:text-lg">
                {hi
                  ? "दिव्यांग सहायता पोर्टल"
                  : "Divyang Assistance Portal"}
              </p>
            </div>

          </a>

          <div className="flex items-center gap-2">

            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#DDE9EB] text-[#607680] hover:bg-[#F3F8F8] sm:flex"
              aria-label={
                hi
                  ? "सूचनाएँ"
                  : "Notifications"
              }
            >
              <Bell size={18} />
            </button>

            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F1F7F7] px-3 py-2.5 text-xs font-black text-[#087F8C] hover:bg-[#E5F3F2]"
            >
              <LogOut size={15} />

              <span className="hidden sm:inline">
                {loggingOut
                  ? hi
                    ? "बाहर निकल रहे हैं..."
                    : "Logging out..."
                  : hi
                    ? "लॉगआउट"
                    : "Logout"}
              </span>
            </button>

          </div>

        </div>

      </header>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <section className="px-4 py-7 sm:px-6 lg:px-8 lg:py-10">

        <div className="mx-auto max-w-7xl">

          {/* =================================================
              WELCOME
          ================================================= */}

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#075665] via-[#087F8C] to-[#36A6A1] p-6 text-white shadow-[0_18px_50px_rgba(7,86,101,0.14)] sm:p-8">

            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

              <div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold">
                  <CheckCircle2 size={13} />

                  {hi
                    ? "आप सफलतापूर्वक लॉगिन हैं"
                    : "You are successfully signed in"}
                </div>

                <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                  {hi
                    ? `नमस्ते, ${user.fullName}`
                    : `Hello, ${user.fullName}`}
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                  {hi
                    ? "आपका व्यक्तिगत सहायता केंद्र यहाँ है। जिस सेवा की जरूरत हो, वहीं से शुरुआत करें।"
                    : "Your personal assistance center is here. Start with the service you need."}
                </p>

              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <UserRound size={22} />
                </div>

                <div>

                  <p className="text-[9px] uppercase tracking-wider text-white/60">
                    {hi
                      ? "आपका खाता"
                      : "Your Account"}
                  </p>

                  <p className="mt-1 text-xs font-bold">
                    {user.email}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              QUICK SERVICES
          ================================================= */}

          <div className="mt-7">

            <div className="mb-4">

              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#087F8C]">
                {hi
                  ? "त्वरित सेवाएँ"
                  : "Quick Services"}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#163D4F] sm:text-2xl">
                {hi
                  ? "आप क्या करना चाहते हैं?"
                  : "What would you like to do?"}
              </h2>

            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {/* ASSISTANCE */}

              <a
                href="/apply"
                className="group rounded-2xl border border-[#DCE9E9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#A9DAD7] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7F5] text-[#087F8C]">
                    <HeartHandshake size={22} />
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-[#9AABB3] transition group-hover:translate-x-1 group-hover:text-[#087F8C]"
                  />

                </div>

                <h3 className="mt-5 text-sm font-black">
                  {hi
                    ? "सहायता के लिए आवेदन"
                    : "Apply for Assistance"}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-[#7A8C95]">
                  {hi
                    ? "अपनी जरूरत के अनुसार सहायता का अनुरोध करें।"
                    : "Request assistance according to your needs."}
                </p>

              </a>

              {/* STATUS */}

              <a
                href="/application-status"
                className="group rounded-2xl border border-[#DCE9E9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#A9DAD7] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FB] text-[#356A9A]">
                    <Search size={22} />
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-[#9AABB3] transition group-hover:translate-x-1"
                  />

                </div>

                <h3 className="mt-5 text-sm font-black">
                  {hi
                    ? "आवेदन की स्थिति"
                    : "Application Status"}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-[#7A8C95]">
                  {hi
                    ? "अपने आवेदन की वर्तमान स्थिति देखें।"
                    : "Check the current status of your application."}
                </p>

              </a>

              {/* DOCUMENTS */}

              <a
                href="/documents"
                className="group rounded-2xl border border-[#DCE9E9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#A9DAD7] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4DF] text-[#B7791F]">
                    <FileText size={22} />
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-[#9AABB3] transition group-hover:translate-x-1"
                  />

                </div>

                <h3 className="mt-5 text-sm font-black">
                  {hi
                    ? "मेरे दस्तावेज़"
                    : "My Documents"}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-[#7A8C95]">
                  {hi
                    ? "अपने जरूरी दस्तावेज़ देखें और प्रबंधित करें।"
                    : "View and manage your important documents."}
                </p>

              </a>

              {/* PROFILE */}

              <a
                href="/profile"
                className="group rounded-2xl border border-[#DCE9E9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#A9DAD7] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0EBFA] text-[#7355A6]">
                    <UserRound size={22} />
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-[#9AABB3] transition group-hover:translate-x-1"
                  />

                </div>

                <h3 className="mt-5 text-sm font-black">
                  {hi
                    ? "मेरी प्रोफ़ाइल"
                    : "My Profile"}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-[#7A8C95]">
                  {hi
                    ? "अपनी व्यक्तिगत जानकारी देखें और अपडेट करें।"
                    : "View and update your personal information."}
                </p>

              </a>

            </div>

          </div>

          {/* =================================================
              ACCOUNT + HELP
          ================================================= */}

          <div className="mt-7 grid gap-5 lg:grid-cols-2">

            <div className="rounded-2xl border border-[#DCE9E9] bg-white p-5 sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F6F5] text-[#087F8C]">
                  <UserRound size={19} />
                </div>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#087F8C]">
                    {hi
                      ? "खाता जानकारी"
                      : "Account Information"}
                  </p>

                  <h2 className="mt-1 text-base font-black">
                    {user.fullName}
                  </h2>
                </div>

              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">

                <div className="rounded-xl bg-[#F5F9F9] p-3">
                  <p className="text-[9px] font-bold uppercase text-[#91A0A8]">
                    {hi ? "ईमेल" : "Email"}
                  </p>

                  <p className="mt-1 break-all text-xs font-bold text-[#526875]">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5F9F9] p-3">
                  <p className="text-[9px] font-bold uppercase text-[#91A0A8]">
                    {hi ? "मोबाइल" : "Mobile"}
                  </p>

                  <p className="mt-1 text-xs font-bold text-[#526875]">
                    {user.phone}
                  </p>
                </div>

              </div>

            </div>

            <div className="rounded-2xl bg-[#073B4C] p-5 text-white sm:p-6">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <ShieldCheck size={22} />
                </div>

                <div>

                  <h2 className="text-base font-black">
                    {hi
                      ? "सहायता चाहिए?"
                      : "Need help?"}
                  </h2>

                  <p className="mt-2 text-xs leading-5 text-white/65">
                    {hi
                      ? "यदि आपको किसी सेवा या आवेदन में सहायता चाहिए, हम आपकी मदद के लिए उपलब्ध हैं।"
                      : "If you need help with any service or application, we are here to support you."}
                  </p>

                  <a
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-[11px] font-black text-[#073B4C]"
                  >
                    {hi
                      ? "सहायता केंद्र"
                      : "Support Centre"}

                    <ArrowRight size={14} />
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-[#DCE9E9] bg-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-8 lg:text-left">

          <p className="text-[9px] text-[#91A0A8]">
            © {new Date().getFullYear()} Anand Jivan Foundation Trust
          </p>

          <p className="text-[9px] text-[#91A0A8]">
            {hi
              ? "सम्मान • सहायता • अवसर"
              : "Dignity • Support • Opportunity"}
          </p>

        </div>

      </footer>

    </main>
  );
}