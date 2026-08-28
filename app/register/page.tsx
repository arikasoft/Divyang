"use client";

import {
  Accessibility,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  HeartHandshake,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import {
  FormEvent,
  useState,
} from "react";

import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

export default function RegisterPage() {
  const {
    language,
  } = useLanguage();

  const hi =
    language === "hi";

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [form, setForm] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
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

    setMessage("");
    setError("");

    if (
      form.password !==
      form.confirmPassword
    ) {
      setError(
        hi
          ? "दोनों पासवर्ड एक जैसे होने चाहिए।"
          : "Passwords do not match."
      );
      return;
    }

    if (form.password.length < 8) {
      setError(
        hi
          ? "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।"
          : "Password must contain at least 8 characters."
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/auth/register",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              fullName:
                form.fullName,
              email:
                form.email,
              phone:
                form.phone,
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
              ? "खाता बनाने में समस्या हुई।"
              : "Unable to create account.")
        );
      }

      setMessage(
        hi
          ? "खाता सफलतापूर्वक बन गया। अब आप प्रवेश कर सकते हैं।"
          : "Your account has been created successfully. You can now login."
      );

      setForm({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : hi
            ? "खाता बनाने में समस्या हुई।"
            : "Unable to create account."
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

      {/* =====================================================
          TOP BAR
      ===================================================== */}

      <div className="border-b border-white/10 bg-[#063B4A] text-white">

        <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-[11px] font-semibold sm:text-xs">

            <Accessibility
              size={17}
            />

            <span>
              {hi
                ? "हर व्यक्ति के लिए सरल और सम्मानजनक सहायता"
                : "Simple and dignified support for everyone"}
            </span>

          </div>

          <LanguageToggle />

        </div>

      </div>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b border-[#DCEBEA] bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">

          <a
            href="/"
            className="group flex items-center gap-3"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#07838C] text-white shadow-sm transition group-hover:scale-105">
              <Accessibility
                size={24}
              />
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
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold text-[#087F8C] transition hover:bg-[#EEF8F8]"
          >

            <ArrowLeft
              size={15}
            />

            <span className="hidden sm:inline">
              {hi
                ? "पोर्टल पर वापस जाएँ"
                : "Back to Portal"}
            </span>

            <span className="sm:hidden">
              {hi
                ? "वापस"
                : "Back"}
            </span>

          </a>

        </div>

      </header>

      {/* =====================================================
          MAIN LANDSCAPE AREA
      ===================================================== */}

      <section
        id="main-content"
        className="relative px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
      >

        {/* soft background circles */}

        <div className="pointer-events-none absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-[#CDEFEA]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 right-[-120px] h-80 w-80 rounded-full bg-[#DDEFFC]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

          {/* =================================================
              LEFT — HOPE / TRUST
          ================================================= */}

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#075665] via-[#087F8C] to-[#36A6A1] p-6 text-white shadow-[0_20px_60px_rgba(7,86,101,0.16)] sm:p-8 lg:min-h-[570px] lg:p-10">

            {/* decorative circles */}

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative flex h-full flex-col justify-between">

              <div>

                {/* badge */}

                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold backdrop-blur-sm">

                  <Sparkles
                    size={13}
                  />

                  {hi
                    ? "एक नई शुरुआत"
                    : "A New Beginning"}

                </div>

                {/* heading */}

                <h1 className="mt-6 max-w-xl text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-[46px]">

                  {hi ? (
                    <>
                      उम्मीद से
                      <br />
                      आगे बढ़ें।
                    </>
                  ) : (
                    <>
                      Move forward
                      <br />
                      with hope.
                    </>
                  )}

                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 sm:text-[15px]">

                  {hi
                    ? "आप अकेले नहीं हैं। इस पोर्टल के माध्यम से सहायता, जानकारी और जरूरी सेवाओं तक पहुँचना अब और आसान है।"
                    : "You are not alone. This portal makes it easier to access assistance, information and essential services."}

                </p>

                {/* hope cards */}

                <div className="mt-7 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3">

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">

                    <HeartHandshake
                      size={19}
                    />

                    <p className="mt-2 text-[10px] font-bold leading-4 sm:text-xs">
                      {hi
                        ? "सहायता"
                        : "Support"}
                    </p>

                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">

                    <ShieldCheck
                      size={19}
                    />

                    <p className="mt-2 text-[10px] font-bold leading-4 sm:text-xs">
                      {hi
                        ? "भरोसा"
                        : "Trust"}
                    </p>

                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">

                    <Accessibility
                      size={19}
                    />

                    <p className="mt-2 text-[10px] font-bold leading-4 sm:text-xs">
                      {hi
                        ? "सुलभता"
                        : "Access"}
                    </p>

                  </div>

                </div>

              </div>

              {/* bottom quote */}

              <div className="mt-8 border-t border-white/15 pt-5">

                <p className="max-w-lg text-xs italic leading-6 text-white/75 sm:text-sm">
                  {hi
                    ? "“हर व्यक्ति सम्मान, अवसर और सहायता का हकदार है।”"
                    : "“Every person deserves dignity, opportunity and support.”"}
                </p>

                <p className="mt-2 text-[9px] font-black uppercase tracking-[0.18em] text-white/55">
                  Anand Jivan Foundation Trust
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              RIGHT — REGISTRATION
          ================================================= */}

          <div className="rounded-[28px] border border-[#DCEAE9] bg-white p-5 shadow-[0_20px_60px_rgba(21,67,78,0.08)] sm:p-7 lg:p-8">

            {/* heading */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <div className="flex items-center gap-2 text-[#087F8C]">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F6F5]">
                    <UserRound
                      size={18}
                    />
                  </div>

                  <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                    {hi
                      ? "नया खाता"
                      : "New Account"}
                  </span>

                </div>

                <h2 className="mt-3 text-2xl font-black tracking-tight text-[#14384A] sm:text-3xl">
                  {hi
                    ? "आइए शुरुआत करें"
                    : "Let's get started"}
                </h2>

                <p className="mt-2 max-w-md text-xs leading-5 text-[#748791]">
                  {hi
                    ? "कुछ आसान जानकारी भरें और अपना सुरक्षित खाता बनाएँ।"
                    : "Enter a few simple details to create your secure account."}
                </p>

              </div>

              <div className="hidden rounded-full bg-[#EAF8F6] px-3 py-1 text-[9px] font-black text-[#087F8C] sm:block">
                {hi
                  ? "आसान प्रक्रिया"
                  : "Easy process"}
              </div>

            </div>

            {/* messages */}

            {message && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-bold text-emerald-700"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  {message}
                </span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-bold text-red-700"
              >
                {error}
              </div>
            )}

            {/* form */}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-4"
            >

              {/* NAME */}

              <div>

                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-[11px] font-black text-[#536875]"
                >
                  {hi
                    ? "पूरा नाम"
                    : "Full Name"}
                </label>

                <div className="relative">

                  <UserRound
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                  />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={
                      form.fullName
                    }
                    onChange={(e) =>
                      updateField(
                        "fullName",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "अपना पूरा नाम"
                        : "Your full name"
                    }
                    className="h-11 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-10 pr-3 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                  />

                </div>

              </div>

              {/* EMAIL + PHONE */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[11px] font-black text-[#536875]"
                  >
                    {hi
                      ? "ईमेल"
                      : "Email"}
                  </label>

                  <div className="relative">

                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={
                        form.email
                      }
                      onChange={(e) =>
                        updateField(
                          "email",
                          e.target.value
                        )
                      }
                      placeholder={
                        hi
                          ? "ईमेल पता"
                          : "Email address"
                      }
                      className="h-11 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-10 pr-3 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                    />

                  </div>

                </div>

                <div>

                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-[11px] font-black text-[#536875]"
                  >
                    {hi
                      ? "मोबाइल नंबर"
                      : "Mobile"}
                  </label>

                  <div className="relative">

                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                    />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="numeric"
                      value={
                        form.phone
                      }
                      onChange={(e) =>
                        updateField(
                          "phone",
                          e.target.value
                        )
                      }
                      placeholder={
                        hi
                          ? "मोबाइल नंबर"
                          : "Mobile number"
                      }
                      className="h-11 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-10 pr-3 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                    />

                  </div>

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label
                  htmlFor="password"
                  className="mb-1.5 block text-[11px] font-black text-[#536875]"
                >
                  {hi
                    ? "पासवर्ड"
                    : "Password"}
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                  />

                  <input
                    id="password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={
                      form.password
                    }
                    onChange={(e) =>
                      updateField(
                        "password",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "कम से कम 8 अक्षर"
                        : "Minimum 8 characters"
                    }
                    className="h-11 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-10 pr-11 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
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
                      <EyeOff
                        size={16}
                      />
                    ) : (
                      <Eye
                        size={16}
                      />
                    )}
                  </button>

                </div>

              </div>

              {/* CONFIRM PASSWORD */}

              <div>

                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-[11px] font-black text-[#536875]"
                >
                  {hi
                    ? "पासवर्ड की पुष्टि"
                    : "Confirm Password"}
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AABB3]"
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={
                      showConfirm
                        ? "text"
                        : "password"
                    }
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={
                      form.confirmPassword
                    }
                    onChange={(e) =>
                      updateField(
                        "confirmPassword",
                        e.target.value
                      )
                    }
                    placeholder={
                      hi
                        ? "पासवर्ड दोबारा लिखें"
                        : "Re-enter password"
                    }
                    className="h-11 w-full rounded-xl border border-[#D8E5E8] bg-[#FBFDFD] pl-10 pr-11 text-sm outline-none transition placeholder:text-[#A7B4BA] focus:border-[#087F8C] focus:bg-white focus:ring-4 focus:ring-[#087F8C]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirm(
                        (value) =>
                          !value
                      )
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#7D909A] hover:bg-[#EEF7F7]"
                    aria-label={
                      showConfirm
                        ? hi
                          ? "पासवर्ड छिपाएँ"
                          : "Hide password"
                        : hi
                          ? "पासवर्ड दिखाएँ"
                          : "Show password"
                    }
                  >
                    {showConfirm ? (
                      <EyeOff
                        size={16}
                      />
                    ) : (
                      <Eye
                        size={16}
                      />
                    )}
                  </button>

                </div>

              </div>

              {/* DECLARATION */}

              <div className="rounded-xl border border-[#E2EEEE] bg-[#F5FAF9] px-3.5 py-3 text-[10px] leading-5 text-[#72858E]">

                {hi
                  ? "पंजीकरण करके आप पुष्टि करते हैं कि आपके द्वारा दी गई जानकारी सही है।"
                  : "By registering, you confirm that the information provided by you is accurate."}

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-5 text-sm font-black text-white shadow-[0_10px_24px_rgba(8,127,140,0.18)] transition hover:-translate-y-0.5 hover:bg-[#066F79] hover:shadow-[0_14px_28px_rgba(8,127,140,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  hi
                    ? "खाता बनाया जा रहा है..."
                    : "Creating account..."
                ) : (
                  <>
                    {hi
                      ? "खाता बनाएँ"
                      : "Create Account"}

                    <ChevronRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}

              </button>

            </form>

            {/* LOGIN */}

            <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 border-t border-[#E7EEEE] pt-5 text-xs">

              <span className="text-[#7A8B94]">
                {hi
                  ? "पहले से खाता है?"
                  : "Already have an account?"}
              </span>

              <a
                href="/login"
                className="font-black text-[#087F8C] hover:underline"
              >
                {hi
                  ? "प्रवेश करें"
                  : "Login"}
              </a>

            </div>

            {/* security */}

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[9px] font-semibold text-[#9AA8AE]">

              <ShieldCheck
                size={13}
              />

              {hi
                ? "आपकी जानकारी सुरक्षित रखी जाती है"
                : "Your information is kept secure"}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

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