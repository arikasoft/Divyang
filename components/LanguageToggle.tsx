"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle() {
  const {
    language,
    setLanguage,
  } = useLanguage();

  return (
    <div
      className="flex items-center rounded-xl bg-white p-1 shadow-sm"
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() =>
          setLanguage("hi")
        }
        aria-pressed={
          language === "hi"
        }
        className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
          language === "hi"
            ? "bg-[#087F8C] text-white shadow-sm"
            : "text-[#536976] hover:bg-[#EEF7F8]"
        }`}
      >
        हिन्दी
      </button>

      <button
        type="button"
        onClick={() =>
          setLanguage("en")
        }
        aria-pressed={
          language === "en"
        }
        className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
          language === "en"
            ? "bg-[#087F8C] text-white shadow-sm"
            : "text-[#536976] hover:bg-[#EEF7F8]"
        }`}
      >
        English
      </button>
    </div>
  );
}