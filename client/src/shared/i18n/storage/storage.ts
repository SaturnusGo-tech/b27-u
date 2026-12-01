import {DEFAULT_APPLICATION_LANGUAGE} from "../constants/constants";
import type {ApplicationLanguage} from "../types/types";

const APPLICATION_LANGUAGE_STORAGE_KEY = "sova:application-language";

export function isApplicationLanguage(
  value: unknown,
): value is ApplicationLanguage {
  return value === "ru" || value === "en";
}

export function readStoredApplicationLanguage(): ApplicationLanguage {
  if (typeof window === "undefined") {
    return DEFAULT_APPLICATION_LANGUAGE;
  }

  const stored = window.localStorage.getItem(APPLICATION_LANGUAGE_STORAGE_KEY);
  return isApplicationLanguage(stored) ? stored : DEFAULT_APPLICATION_LANGUAGE;
}

export function writeStoredApplicationLanguage(
  language: ApplicationLanguage,
): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(APPLICATION_LANGUAGE_STORAGE_KEY, language);
}
