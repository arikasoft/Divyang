"use client";

import {
  Accessibility,
  ArrowUpRight,
  Globe2,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

import {
  useLanguage,
} from "@/components/LanguageProvider";

export default function Footer() {
  const {
    language,
  } = useLanguage();

  const isHindi =
    language === "hi";

  const year =
    new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#10152D] text-white">

      {/* Background decoration */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#7048E8]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#3157D5]/10 blur-3xl" />

      {/* =====================================================
          ACCESSIBILITY STRIP
      ===================================================== */}

      <div className="border-b border-white/10 bg-[#090E21]">

        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-[10px] font-bold text-white/65">

            <Accessibility
              size={15}
              className="text-[#F0C96B]"
            />

            <span>
              {isHindi
                ? "सभी के लिए समान अवसर, सम्मान और सहायता"
                : "Equal opportunity, dignity and support for all"}
            </span>

          </div>

          <div className="flex items-center gap-4 text-[9px] font-bold text-white/45">

            <span className="flex items-center gap-1">
              <ShieldCheck size={12} />

              {isHindi
                ? "सुरक्षित पोर्टल"
                : "Secure Portal"}
            </span>

            <span className="h-3 w-px bg-white/15" />

            <span>
              AJFT Divyang Portal
            </span>

          </div>

        </div>

      </div>

      {/* =====================================================
          MAIN FOOTER
      ===================================================== */}

      <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]">

          {/* BRAND */}

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F0C96B] to-[#DCA943] text-[#10152D] shadow-lg">

                <Accessibility
                  size={25}
                />

              </div>

              <div>

                <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#F0C96B]">
                  AJFT
                </p>

                <h2 className="text-base font-black">
                  {isHindi
                    ? "दिव्यांग सहायता पोर्टल"
                    : "Divyang Assistance Portal"}
                </h2>

              </div>

            </div>

            <p className="mt-5 max-w-md text-sm leading-6 text-white/55">

              {isHindi
                ? "दिव्यांग नागरिकों को सहायता, अवसर और सम्मान के साथ जोड़ने के लिए एक सरल और सुरक्षित डिजिटल मंच।"
                : "A simple and secure digital platform connecting persons with disabilities with assistance, opportunities and dignity."}

            </p>

            {/* SOCIAL LINKS */}

            <div className="mt-6 flex items-center gap-2">

              <Social
                href="#"
                label="Facebook"
                icon="f"
              />

              <Social
                href="#"
                label="Instagram"
                icon="◎"
              />

              <Social
                href="#"
                label="LinkedIn"
                icon="in"
              />

              <Social
                href="#"
                label="YouTube"
                icon="▶"
              />

            </div>

          </div>

          {/* QUICK LINKS */}

          <div>

            <FooterHeading>
              {isHindi
                ? "त्वरित लिंक"
                : "Quick Links"}
            </FooterHeading>

            <div className="space-y-3">

              <FooterLink
                href="/"
                label={
                  isHindi
                    ? "होम"
                    : "Home"
                }
              />

              <FooterLink
                href="/apply"
                label={
                  isHindi
                    ? "सहायता के लिए आवेदन"
                    : "Apply for Assistance"
                }
              />

              <FooterLink
                href="/application-status"
                label={
                  isHindi
                    ? "आवेदन स्थिति"
                    : "Application Status"
                }
              />

              <FooterLink
                href="/dashboard"
                label={
                  isHindi
                    ? "मेरा डैशबोर्ड"
                    : "My Dashboard"
                }
              />

              <FooterLink
                href="/register"
                label={
                  isHindi
                    ? "नया पंजीकरण"
                    : "Create Account"
                }
              />

            </div>

          </div>

          {/* IMPORTANT */}

          <div>

            <FooterHeading>
              {isHindi
                ? "महत्वपूर्ण"
                : "Important"}
            </FooterHeading>

            <div className="space-y-3">

              <FooterLink
                href="/privacy"
                label={
                  isHindi
                    ? "गोपनीयता नीति"
                    : "Privacy Policy"
                }
              />

              <FooterLink
                href="/terms"
                label={
                  isHindi
                    ? "नियम एवं शर्तें"
                    : "Terms & Conditions"
                }
              />

              <FooterLink
                href="/contact"
                label={
                  isHindi
                    ? "संपर्क करें"
                    : "Contact Us"
                }
              />

              <FooterLink
                href="/login"
                label={
                  isHindi
                    ? "लॉगिन"
                    : "Login"
                }
              />

            </div>

          </div>

          {/* CONTACT */}

          <div>

            <FooterHeading>
              {isHindi
                ? "संपर्क"
                : "Contact"}
            </FooterHeading>

            <div className="space-y-4">

              <ContactRow
                icon={
                  <MapPin size={16} />
                }
                text="Anand Jivan Foundation Trust"
              />

              <ContactRow
                icon={
                  <Phone size={16} />
                }
                text="+91 XXXXX XXXXX"
              />

              <ContactRow
                icon={
                  <Mail size={16} />
                }
                text="info@ajmsbihar.org"
              />

              <ContactRow
                icon={
                  <Globe2 size={16} />
                }
                text="ajmsbihar.org"
              />

            </div>

          </div>

        </div>

        {/* =================================================
            HELP CARD
        ================================================= */}

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.06] to-white/[0.02] p-5">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0C96B] text-[#10152D]">

                <HeartHandshake
                  size={19}
                />

              </div>

              <div>

                <h3 className="text-sm font-black">

                  {isHindi
                    ? "सहायता की जरूरत है?"
                    : "Need assistance?"}

                </h3>

                <p className="mt-1 text-xs text-white/45">

                  {isHindi
                    ? "ऑनलाइन आवेदन करके अपनी सहायता की जरूरत दर्ज करें।"
                    : "Submit your assistance requirement through our online application."}

                </p>

              </div>

            </div>

            <a
              href="/apply"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F0C96B] px-5 py-3 text-[10px] font-black text-[#10152D] transition hover:bg-[#F6D98D]"
            >

              {isHindi
                ? "अभी आवेदन करें"
                : "Apply Now"}

              <ArrowUpRight
                size={15}
              />

            </a>

          </div>

        </div>

      </div>

      {/* =====================================================
          BOTTOM
      ===================================================== */}

      <div className="border-t border-white/10 bg-[#070B1B]">

        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">

          <p className="text-[9px] font-bold text-white/40">

            © {year} Anand Jivan Foundation Trust.

            {" "}

            {isHindi
              ? "सर्वाधिकार सुरक्षित।"
              : "All rights reserved."}

          </p>

          <p className="text-[9px] font-bold text-white/30">

            {isHindi
              ? "दिव्यांग नागरिकों के लिए समर्पित"
              : "Dedicated to persons with disabilities"}

          </p>

        </div>

      </div>

    </footer>
  );
}

/*
 * ============================================================
 * FOOTER HEADING
 * ============================================================
 */

function FooterHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h3 className="mb-5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F0C96B]">
      {children}
    </h3>
  );
}

/*
 * ============================================================
 * FOOTER LINK
 * ============================================================
 */

function FooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 text-xs font-semibold text-white/50 transition hover:text-white"
    >

      <span className="h-1 w-1 rounded-full bg-[#F0C96B]/60 transition group-hover:bg-[#F0C96B]" />

      {label}

    </a>
  );
}

/*
 * ============================================================
 * CONTACT ROW
 * ============================================================
 */

function ContactRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">

      <div className="mt-0.5 text-[#F0C96B]">
        {icon}
      </div>

      <span className="text-xs leading-5 text-white/50">
        {text}
      </span>

    </div>
  );
}

/*
 * ============================================================
 * SOCIAL
 * ============================================================
 */

function Social({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[11px] font-black text-white/45 transition hover:border-[#F0C96B]/40 hover:bg-[#F0C96B] hover:text-[#10152D]"
    >
      {icon}
    </a>
  );
}