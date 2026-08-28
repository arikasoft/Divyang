"use client";

import {
  Accessibility,
  ChevronDown,
  Globe2,
  HeartHandshake,
  LogIn,
  Menu,
  UserPlus,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

type Language = "hi" | "en";

export default function Header() {
  const [language, setLanguage] =
    useState<Language>("hi");

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [languageOpen, setLanguageOpen] =
    useState(false);

  /*
   * ==========================================================
   * LANGUAGE
   * ==========================================================
   */

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "ajft_divyang_language"
      );

    if (
      saved === "hi" ||
      saved === "en"
    ) {
      setLanguage(saved);
    }
  }, []);

  function changeLanguage(
    value: Language
  ) {
    setLanguage(value);

    localStorage.setItem(
      "ajft_divyang_language",
      value
    );

    setLanguageOpen(false);

    /*
     * Allow other components to react.
     */

    window.dispatchEvent(
      new CustomEvent(
        "ajft-language-change",
        {
          detail: value,
        }
      )
    );
  }

  const isHindi =
    language === "hi";

  /*
   * ==========================================================
   * NAVIGATION
   * ==========================================================
   */

  const navigation = isHindi
    ? [
        {
          label: "होम",
          href: "/",
        },
        {
          label: "सहायता के लिए आवेदन",
          href: "/apply",
        },
        {
          label: "आवेदन स्थिति",
          href: "/application-status",
        },
        {
          label: "डैशबोर्ड",
          href: "/dashboard",
        },
      ]
    : [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Apply for Assistance",
          href: "/apply",
        },
        {
          label: "Application Status",
          href: "/application-status",
        },
        {
          label: "Dashboard",
          href: "/dashboard",
        },
      ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E4E8F0] bg-white/95 shadow-sm backdrop-blur">

      {/* ====================================================
          TOP ACCESSIBILITY BAR
      ==================================================== */}

      <div className="hidden border-b border-[#EEF0F5] bg-[#F8F9FD] lg:block">

        <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-between px-5 text-[9px] font-bold text-[#69758C]">

          <div className="flex items-center gap-2">

            <Accessibility
              size={13}
              className="text-[#3157D5]"
            />

            <span>
              {isHindi
                ? "सभी के लिए समान अवसर और सम्मान"
                : "Equal opportunity and dignity for all"}
            </span>

          </div>

          <div className="flex items-center gap-4">

            <span>
              {isHindi
                ? "Anand Jivan Foundation Trust"
                : "Anand Jivan Foundation Trust"}
            </span>

            <span className="h-3 w-px bg-[#DCE1EA]" />

            <span>
              {isHindi
                ? "दिव्यांग सहायता पोर्टल"
                : "Divyang Assistance Portal"}
            </span>

          </div>

        </div>

      </div>

      {/* ====================================================
          MAIN HEADER
      ==================================================== */}

      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* BRAND */}

        <a
          href="/"
          className="group flex items-center gap-3"
        >

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3157D5] to-[#7048E8] text-white shadow-md shadow-[#3157D5]/20 transition group-hover:scale-105">

            <Accessibility
              size={23}
            />

          </div>

          <div>

            <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#3157D5]">
              AJFT
            </p>

            <h1 className="text-sm font-black leading-tight text-[#18233A] sm:text-base">
              {isHindi
                ? "दिव्यांग सहायता पोर्टल"
                : "Divyang Assistance Portal"}
            </h1>

          </div>

        </a>

        {/* DESKTOP NAV */}

        <nav className="hidden items-center gap-1 lg:flex">

          {navigation.map(
            (item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2.5 text-[11px] font-black text-[#5D6980] transition hover:bg-[#F1F3FF] hover:text-[#3157D5]"
              >
                {item.label}
              </a>
            )
          )}

        </nav>

        {/* RIGHT ACTIONS */}

        <div className="flex items-center gap-2">

          {/* LANGUAGE */}

          <div className="relative">

            <button
              type="button"
              onClick={() =>
                setLanguageOpen(
                  !languageOpen
                )
              }
              className="flex h-10 items-center gap-1.5 rounded-xl border border-[#E0E4EE] bg-white px-3 text-[10px] font-black text-[#4F5B72] hover:bg-[#F7F8FC]"
              aria-label="Change language"
            >

              <Globe2
                size={15}
                className="text-[#3157D5]"
              />

              <span>
                {isHindi
                  ? "हिंदी"
                  : "English"}
              </span>

              <ChevronDown
                size={13}
              />

            </button>

            {languageOpen && (
              <div className="absolute right-0 top-12 w-32 overflow-hidden rounded-xl border border-[#E1E5EE] bg-white p-1.5 shadow-xl">

                <button
                  type="button"
                  onClick={() =>
                    changeLanguage(
                      "hi"
                    )
                  }
                  className={`flex w-full rounded-lg px-3 py-2.5 text-left text-[10px] font-black ${
                    isHindi
                      ? "bg-[#EEF1FF] text-[#3157D5]"
                      : "text-[#68738A] hover:bg-[#F6F7FA]"
                  }`}
                >
                  हिंदी
                </button>

                <button
                  type="button"
                  onClick={() =>
                    changeLanguage(
                      "en"
                    )
                  }
                  className={`flex w-full rounded-lg px-3 py-2.5 text-left text-[10px] font-black ${
                    !isHindi
                      ? "bg-[#EEF1FF] text-[#3157D5]"
                      : "text-[#68738A] hover:bg-[#F6F7FA]"
                  }`}
                >
                  English
                </button>

              </div>
            )}

          </div>

          {/* LOGIN */}

          <a
            href="/login"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-[#DDE2EC] px-3 text-[10px] font-black text-[#4C5870] hover:bg-[#F5F7FC] sm:flex"
          >

            <LogIn
              size={15}
            />

            {isHindi
              ? "लॉगिन"
              : "Login"}

          </a>

          {/* REGISTER */}

          <a
            href="/register"
            className="hidden h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#3157D5] to-[#7048E8] px-3.5 text-[10px] font-black text-white shadow-md shadow-[#3157D5]/15 hover:from-[#294CC5] hover:to-[#643DDC] sm:flex"
          >

            <UserPlus
              size={15}
            />

            {isHindi
              ? "पंजीकरण"
              : "Register"}

          </a>

          {/* MOBILE MENU */}

          <button
            type="button"
            onClick={() =>
              setMenuOpen(
                !menuOpen
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0E4EE] text-[#4E5A70] hover:bg-[#F5F7FC] lg:hidden"
            aria-label={
              isHindi
                ? "मेन्यू खोलें"
                : "Open menu"
            }
          >

            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}

          </button>

        </div>

      </div>

      {/* ====================================================
          MOBILE MENU
      ==================================================== */}

      {menuOpen && (
        <div className="border-t border-[#E7EAF1] bg-white lg:hidden">

          <nav className="mx-auto max-w-[1400px] space-y-1 px-4 py-3">

            {navigation.map(
              (item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-xs font-black text-[#526078] hover:bg-[#F1F3FF] hover:text-[#3157D5]"
                >

                  <span>
                    {item.label}
                  </span>

                  <ChevronDown
                    size={14}
                    className="-rotate-90"
                  />

                </a>
              )
            )}

            <div className="my-2 border-t border-[#EEF0F5]" />

            <a
              href="/login"
              onClick={() =>
                setMenuOpen(false)
              }
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-black text-[#526078] hover:bg-[#F5F7FC]"
            >

              <LogIn size={16} />

              {isHindi
                ? "लॉगिन"
                : "Login"}

            </a>

            <a
              href="/register"
              onClick={() =>
                setMenuOpen(false)
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3157D5] to-[#7048E8] px-4 py-3 text-xs font-black text-white"
            >

              <UserPlus
                size={16}
              />

              {isHindi
                ? "नया पंजीकरण"
                : "Create Account"}

            </a>

          </nav>

        </div>
      )}

      {/* ====================================================
          MOBILE HELP STRIP
      ==================================================== */}

      <div className="border-t border-[#EEF0F5] bg-[#F8F9FD] lg:hidden">

        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2 px-4 py-2 text-[9px] font-bold text-[#727D91]">

          <HeartHandshake
            size={13}
            className="text-[#3157D5]"
          />

          <span>
            {isHindi
              ? "जरूरतमंद दिव्यांग नागरिकों की सहायता के लिए"
              : "Support for persons with disabilities"}
          </span>

        </div>

      </div>

    </header>
  );
}