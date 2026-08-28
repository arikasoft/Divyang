import { hi } from "./hi";
import { en } from "./en";

export {
  hi,
  en,
};

export type Language =
  "hi" | "en";

export const translations = {
  hi,
  en,
};

export function getTranslations(
  language: Language
) {
  return translations[language];
}