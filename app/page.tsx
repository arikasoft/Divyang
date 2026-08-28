"use client";

import {
  Accessibility,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  HeartHandshake,
  LogIn,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import {
  useLanguage,
} from "@/components/LanguageProvider";

import HomeSlider from "@/components/home-slider";

export default function HomePage() {
  const {
    language,
  } = useLanguage();

  const isHindi =
    language === "hi";

  return (
    <main className="overflow-hidden bg-[#F6F8FC]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-white">

        {/* Decorative background */}

        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#3157D5]/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#7048E8]/10 blur-3xl" />

        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div className="relative">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE3F2] bg-[#F7F8FF] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-[#3157D5]">

                <ShieldCheck size={13} />

                {isHindi
                  ? "सुरक्षित और सरल सहायता पोर्टल"
                  : "Secure & Simple Assistance Portal"}

              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#17233C] sm:text-5xl lg:text-6xl">

                {isHindi ? (
                  <>
                    उम्मीद से
                    <br />
                    <span className="bg-gradient-to-r from-[#3157D5] to-[#7048E8] bg-clip-text text-transparent">
                      सहायता तक
                    </span>
                  </>
                ) : (
                  <>
                    From Hope
                    <br />
                    <span className="bg-gradient-to-r from-[#3157D5] to-[#7048E8] bg-clip-text text-transparent">
                      to Assistance
                    </span>
                  </>
                )}

              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#68748A] sm:text-base">

                {isHindi
                  ? "दिव्यांग नागरिकों के लिए सहायता प्राप्त करना अब आसान है। ऑनलाइन आवेदन करें, अपनी जानकारी सुरक्षित रखें और आवेदन की स्थिति कभी भी देखें।"
                  : "Getting assistance is now easier for persons with disabilities. Apply online, keep your information secure and track your application anytime."}

              </p>

              {/* PRIMARY ACTIONS */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href="/apply"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3157D5] to-[#7048E8] px-6 py-4 text-xs font-black text-white shadow-lg shadow-[#3157D5]/20 transition hover:-translate-y-0.5 hover:shadow-xl"
                >

                  <HeartHandshake size={18} />

                  {isHindi
                    ? "सहायता के लिए आवेदन करें"
                    : "Apply for Assistance"}

                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />

                </a>

                <a
                  href="/application-status"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DDE2EC] bg-white px-6 py-4 text-xs font-black text-[#4D5A72] shadow-sm transition hover:border-[#C7D0E9] hover:bg-[#F8F9FF]"
                >

                  <FileSearch
                    size={18}
                    className="text-[#3157D5]"
                  />

                  {isHindi
                    ? "आवेदन की स्थिति देखें"
                    : "Track Application"}

                </a>

              </div>

              {/* TRUST */}

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">

                <TrustPoint
                  text={
                    isHindi
                      ? "सरल ऑनलाइन आवेदन"
                      : "Simple online application"
                  }
                />

                <TrustPoint
                  text={
                    isHindi
                      ? "सुरक्षित जानकारी"
                      : "Secure information"
                  }
                />

                <TrustPoint
                  text={
                    isHindi
                      ? "आवेदन ट्रैक करें"
                      : "Track application"
                  }
                />

              </div>

            </div>

            {/* =================================================
                RIGHT CARD
            ================================================= */}

            <div className="relative mx-auto w-full max-w-[520px]">

              <div className="rounded-[30px] bg-gradient-to-br from-[#3157D5] via-[#4B4FD9] to-[#7048E8] p-1 shadow-2xl shadow-[#3157D5]/20">

                <div className="rounded-[27px] bg-white p-6 sm:p-8">

                  <div className="flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF1FF] text-[#3157D5]">

                      <Accessibility size={30} />

                    </div>

                    <span className="rounded-full bg-[#EAF8F1] px-3 py-1.5 text-[9px] font-black text-[#188653]">

                      {isHindi
                        ? "सहायता उपलब्ध"
                        : "Support Available"}

                    </span>

                  </div>

                  <h2 className="mt-7 text-2xl font-black text-[#17233C]">

                    {isHindi
                      ? "आप अकेले नहीं हैं।"
                      : "You are not alone."}

                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#788398]">

                    {isHindi
                      ? "अपनी जरूरत बताइए। हमारी सहायता प्रक्रिया आपको सही दिशा तक पहुँचाने के लिए बनाई गई है।"
                      : "Tell us what you need. Our assistance process is designed to help you reach the right support."}

                  </p>

                  <div className="mt-7 space-y-3">

                    <FeatureRow
                      number="01"
                      title={
                        isHindi
                          ? "आवेदन करें"
                          : "Submit Application"
                      }
                      description={
                        isHindi
                          ? "अपनी आवश्यक जानकारी भरें।"
                          : "Provide your required information."
                      }
                    />

                    <FeatureRow
                      number="02"
                      title={
                        isHindi
                          ? "समीक्षा"
                          : "Review"
                      }
                      description={
                        isHindi
                          ? "आपके आवेदन की जांच की जाएगी।"
                          : "Your application will be reviewed."
                      }
                    />

                    <FeatureRow
                      number="03"
                      title={
                        isHindi
                          ? "सहायता"
                          : "Assistance"
                      }
                      description={
                        isHindi
                          ? "योग्य सहायता प्रक्रिया आगे बढ़ेगी।"
                          : "Eligible assistance will move forward."
                      }
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          LANDSCAPE IMAGE SLIDER
      ===================================================== */}

      <HomeSlider />

      {/* =====================================================
          QUICK ACTIONS
      ===================================================== */}

      <section className="border-y border-[#E5E8F0] bg-[#F8F9FD]">

        <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">

          <div className="grid gap-3 sm:grid-cols-3">

            <QuickCard
              href="/apply"
              icon={
                <HeartHandshake size={21} />
              }
              title={
                isHindi
                  ? "मुझे सहायता चाहिए"
                  : "I Need Assistance"
              }
              description={
                isHindi
                  ? "नया आवेदन शुरू करें"
                  : "Start a new application"
              }
            />

            <QuickCard
              href="/application-status"
              icon={
                <FileSearch size={21} />
              }
              title={
                isHindi
                  ? "मेरा आवेदन"
                  : "My Application"
              }
              description={
                isHindi
                  ? "आवेदन की स्थिति देखें"
                  : "Check application status"
              }
            />

            <QuickCard
              href="/dashboard"
              icon={
                <Accessibility size={21} />
              }
              title={
                isHindi
                  ? "मेरा डैशबोर्ड"
                  : "My Dashboard"
              }
              description={
                isHindi
                  ? "अपने खाते में जाएँ"
                  : "Open your account"
              }
            />

          </div>

        </div>

      </section>

      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="bg-white">

        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#3157D5]">

              {isHindi
                ? "कैसे काम करता है"
                : "How it works"}

            </p>

            <h2 className="mt-2 text-3xl font-black text-[#17233C]">

              {isHindi
                ? "सिर्फ तीन आसान चरण"
                : "Just three simple steps"}

            </h2>

            <p className="mt-3 text-sm leading-6 text-[#7A8599]">

              {isHindi
                ? "पूरी प्रक्रिया को जितना संभव हो उतना आसान बनाया गया है।"
                : "The entire process is designed to be as simple as possible."}

            </p>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            <StepCard
              number="01"
              title={
                isHindi
                  ? "पंजीकरण करें"
                  : "Register"
              }
              description={
                isHindi
                  ? "अपना सुरक्षित खाता बनाएं और अपनी मूल जानकारी दर्ज करें।"
                  : "Create your secure account and provide your basic information."
              }
            />

            <StepCard
              number="02"
              title={
                isHindi
                  ? "आवेदन भरें"
                  : "Apply"
              }
              description={
                isHindi
                  ? "अपनी सहायता की जरूरत के बारे में सरल आवेदन भरें।"
                  : "Submit a simple application describing the assistance you need."
              }
            />

            <StepCard
              number="03"
              title={
                isHindi
                  ? "स्थिति देखें"
                  : "Track"
              }
              description={
                isHindi
                  ? "Application ID के माध्यम से अपने आवेदन की स्थिति देखें।"
                  : "Track your application status using your Application ID."
              }
            />

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-[#F6F8FC]">

        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">

          <div className="overflow-hidden rounded-[28px] bg-[#10152D] shadow-xl">

            <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-12">

              <div>

                <div className="flex items-center gap-2 text-[#F0C96B]">

                  <ShieldCheck size={17} />

                  <span className="text-[9px] font-black uppercase tracking-[0.2em]">

                    {isHindi
                      ? "आपकी जानकारी सुरक्षित है"
                      : "Your information is secure"}

                  </span>

                </div>

                <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">

                  {isHindi
                    ? "पहले से खाता है?"
                    : "Already have an account?"}

                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">

                  {isHindi
                    ? "लॉगिन करके अपना आवेदन, प्रोफाइल और सहायता स्थिति आसानी से देखें।"
                    : "Login to easily access your application, profile and assistance status."}

                </p>

              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

                <a
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-xs font-black text-[#18233A] transition hover:bg-[#F0C96B]"
                >

                  <LogIn size={17} />

                  {isHindi
                    ? "लॉगिन करें"
                    : "Login"}

                </a>

                <a
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-xs font-black text-white transition hover:border-[#F0C96B] hover:text-[#F0C96B]"
                >

                  <UserPlus size={17} />

                  {isHindi
                    ? "नया पंजीकरण"
                    : "Create Account"}

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

/*
 * ============================================================
 * TRUST POINT
 * ============================================================
 */

function TrustPoint({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#778399]">

      <CheckCircle2
        size={14}
        className="text-[#1C9A67]"
      />

      {text}

    </div>
  );
}

/*
 * ============================================================
 * FEATURE ROW
 * ============================================================
 */

function FeatureRow({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#EDF0F5] bg-[#FAFBFD] p-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF1FF] text-[9px] font-black text-[#3157D5]">

        {number}

      </div>

      <div className="min-w-0">

        <p className="text-xs font-black text-[#354158]">
          {title}
        </p>

        <p className="mt-0.5 text-[10px] text-[#8A94A7]">
          {description}
        </p>

      </div>

    </div>
  );
}

/*
 * ============================================================
 * QUICK CARD
 * ============================================================
 */

function QuickCard({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-[#E1E5EE] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C9D1E7] hover:shadow-md"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF1FF] text-[#3157D5] transition group-hover:bg-[#3157D5] group-hover:text-white">

        {icon}

      </div>

      <div className="min-w-0">

        <p className="text-xs font-black text-[#354158]">
          {title}
        </p>

        <p className="mt-1 text-[10px] font-medium text-[#8993A5]">
          {description}
        </p>

      </div>

      <ArrowRight
        size={15}
        className="ml-auto shrink-0 text-[#B0B8C7] transition group-hover:translate-x-1 group-hover:text-[#3157D5]"
      />

    </a>
  );
}

/*
 * ============================================================
 * STEP CARD
 * ============================================================
 */

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative rounded-2xl border border-[#E2E6EF] bg-white p-6 shadow-sm">

      <span className="text-4xl font-black text-[#E9ECF5]">
        {number}
      </span>

      <h3 className="mt-4 text-base font-black text-[#29354C]">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-[#7D889B]">
        {description}
      </p>

    </div>
  );
}