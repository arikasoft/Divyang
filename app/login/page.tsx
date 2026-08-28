"use client";

import {
  Accessibility,
  ArrowLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HeartHandshake,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  FormEvent,
  useState,
} from "react";

import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

export default function LoginPage() {
  const { language } =
    useLanguage();

  const hi =
    language === "hi";

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [form, setForm] =
    useState({
      email: "",
      password: "",
    });

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/auth/login",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              email:
                form.email.trim(),
              password:
                form.password,
            }),
          }
        );

      const result =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            (hi
              ? "ईमेल या पासवर्ड गलत है।"
              : "Invalid email or password.")
        );
      }

      window.location.href =
        "/dashboard";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : hi
            ? "प्रवेश करने में समस्या हुई।"
            : "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      lang={hi ? "hi" : "en"}
      className="min-h-screen overflow-x-hidden bg-[#F4FAF9] text-[#163447]"
    >
      {/* TOP BAR */}

      <div className="bg-[#063B4A] text-white">
        <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-[11px] font-semibold sm:text-xs">
            <Accessibility size={17} />

            <span>
              {hi
                ? "हर व्यक्ति के लिए सरल और सम्मानजनक सहायता"
                : "Simple and dignified support for everyone"}
            </span>
          </div>

          <LanguageToggle />

        </div>
      </div>

      {/* HEADER */}

      <header className="border-b border-[#DCEBEA] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">

          <a
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07838C] text-white shadow-sm">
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

          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold text-[#087F8C] hover:bg-[#EEF8F8]"
          >
            <ArrowLeft size={15} />

            <span className="hidden sm:inline">
              {hi
                ? "पोर्टल पर वापस जाएँ"
                : "Back to Portal"}
            </span>

            <span className="sm:hidden">
              {hi ? "वापस" : "Back"}
            </span>
          </a>

        </div>
      </header>

      {/* MAIN */}

      <section className="relative px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-12">

        <div className="pointer-events-none absolute left-[-100px] top-20 h-72 w-72 rounded-full bg-[#CDEFEA]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 right-[-100px] h-80 w-80 rounded-full bg-[#DDEFFC]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

          {/* LEFT */}

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#075665] via-[#087F8C] to-[#36A6A1] p-6 text-white shadow-[0_20px_60px_rgba(7,86,101,0.16)] sm:p-8 lg:min-h-[520px] lg:p-10">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative flex h-full flex-col justify-between">

              <div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold backdrop-blur-sm">
                  <Sparkles size={13} />

                  {hi
                    ? "आपका सफर यहीं से"
                    : "Your journey starts here"}
                </div>

                <h1 className="mt-6 max-w-xl text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-[46px]">

                  {hi ? (
                    <>
                      फिर से
                      <br />
                      जुड़िए।
                    </>
                  ) : (
                    <>
                      Welcome
                      <br />
                      back.
                    </>
                  )}

                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 sm:text-[15px]">
                  {hi
                    ? "अपने खाते में प्रवेश करें और सहायता, आवेदन तथा जरूरी सेवाओं को एक ही जगह से आसानी से प्रबंधित करें।"
                    : "Sign in to access assistance, applications and essential services from one simple place."}
                </p>

                <div className="mt-8 space-y-3">

                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                    <HeartHandshake size={20} />

                    <span className="text-xs font-bold">
                      {hi
                        ? "सहायता तक आसान पहुँच"
                        : "Easy access to assistance"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                    <ShieldCheck size={20} />

                    <span className="text-xs font-bold">
                      {hi
                        ? "सुरक्षित और भरोसेमंद"
                        : "Secure and trusted"}
                    </span>
                  </div>

                </div>

              </div>

              <div className="mt-8 border-t border-white/15 pt-5">

                <p className="text-xs italic leading-6 text-white/75 sm:text-sm">
                  {hi
                    ? "“उम्मीद वहीं से शुरू होती है जहाँ कोई आपका साथ देने के लिए तैयार हो।”"
                    : "“Hope begins where someone is ready to stand beside you.”"}
                </p>

              </div>

            </div>
          </div>

          {/* RIGHT LOGIN */}

          <div className="rounded-[28px] border border-[#DCEAE9] bg-white p-5 shadow-[0_20px_60px_rgba(21,67,78,0.08)] sm:p-7 lg:p-9">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F6F5] text-[#087F8C]">
                <LockKeyhole size={19} />
              </div>

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#087F8C]">
                  {hi
                    ? "सुरक्षित प्रवेश"
                    : "Secure Access"}
                </p>

                <h2 className="mt-1 text-2xl font-black tracking-tight text-[#14384A]">
                  {hi
                    ? "अपने खाते में प्रवेश करें"
                    : "Sign in to your account"}
                </h2>
              </div>

            </div>

            <p className="mt-4 text-xs leading-5 text-[#748791]">
              {hi
                ? "अपना पंजीकृत ईमेल और पासवर्ड दर्ज करें।"
                : "Enter your registered email and password."}
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold leading-5 text-red-700"
              >
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              {/* EMAIL */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-black text-[#536875]"
                >
                  {hi
                    ? "ईमेल पता"
                    : "Email Address"}
                </label>

                <div className="relative">

                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                  />

                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      updateField(
                        "email",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "अपना ईमेल पता"
                        : "Enter your email"
                    }
                    className="h-12 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-11 pr-3 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <div className="mb-1.5 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-[11px] font-black text-[#536875]"
                  >
                    {hi
                      ? "पासवर्ड"
                      : "Password"}
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-[10px] font-bold text-[#087F8C] hover:underline"
                  >
                    {hi
                      ? "पासवर्ड भूल गए?"
                      : "Forgot password?"}
                  </a>

                </div>

                <div className="relative">

                  <LockKeyhole
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                  />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    required
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) =>
                      updateField(
                        "password",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "अपना पासवर्ड"
                        : "Enter your password"
                    }
                    className="h-12 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-11 pr-12 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (value) =>
                          !value
                      )
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#7D909A] hover:bg-[#EEF7F7]"
                    aria-label={
                      showPassword
                        ? hi
                          ? "पासवर्ड छिपाएँ"
                          : "Hide password"
                        : hi
                          ? "पासवर्ड दिखाएँ"
                          : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] text-sm font-black text-white shadow-[0_10px_24px_rgba(8,127,140,0.18)] transition hover:-translate-y-0.5 hover:bg-[#066F79] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  hi
                    ? "प्रवेश हो रहा है..."
                    : "Signing in..."
                ) : (
                  <>
                    {hi
                      ? "प्रवेश करें"
                      : "Sign In"}

                    <ChevronRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

            </form>

            {/* REGISTER */}

            <div className="mt-7 rounded-2xl bg-[#F4FAF9] p-4 text-center">

              <p className="text-xs text-[#71848F]">
                {hi
                  ? "अभी तक खाता नहीं बनाया?"
                  : "Don't have an account yet?"}
              </p>

              <a
                href="/register"
                className="mt-2 inline-flex items-center gap-1 text-sm font-black text-[#087F8C] hover:underline"
              >
                {hi
                  ? "नया खाता बनाएँ"
                  : "Create an account"}

                <ChevronRight
                  size={15}
                />
              </a>

            </div>

            {/* SECURITY */}

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[9px] font-semibold text-[#9AA8AE]">

              <ShieldCheck
                size={13}
              />

              {hi
                ? "आपकी जानकारी सुरक्षित है"
                : "Your information is secure"}

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-[#DCEAE9] bg-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:px-6 lg:px-8 lg:text-left">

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