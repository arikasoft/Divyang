"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { en, hi } from "@/lib/i18n";

export type Language = "hi" | "en";

type LanguageContextType = {
  language: Language;
  t: typeof hi;
  setLanguage: (language: Language) => void;
};

const LanguageContext =
  createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguageState] =
    useState<Language>("hi");

  useEffect(() => {
    const saved =
      window.localStorage.getItem(
        "ajft-language"
      );

    if (
      saved === "hi" ||
      saved === "en"
    ) {
      setLanguageState(saved);
    }

    document.documentElement.lang =
      saved === "en" ? "en" : "hi";
  }, []);

  function setLanguage(
    value: Language
  ) {
    setLanguageState(value);

    window.localStorage.setItem(
      "ajft-language",
      value
    );

    document.documentElement.lang =
      value === "en" ? "en" : "hi";
  }

  const translations =
    language === "en"
      ? en
      : hi;

  return (
    <LanguageContext.Provider
      value={{
        language,
        t: translations,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context =
    useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}