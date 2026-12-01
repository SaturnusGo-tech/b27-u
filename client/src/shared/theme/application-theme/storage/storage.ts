import {APPLICATION_THEME_STORAGE_KEY} from "../constants/constants";
import {isApplicationTheme} from "../helpers/helpers";
import type {ApplicationTheme} from "../types/types";

/**
 * Читает `Stored Application Theme` в контуре общей theme-инфраструктуры клиента.
 * Фиксирует назначение функции на уровне модуля, не меняя границы ответственности.
 */
export function readStoredApplicationTheme(): ApplicationTheme | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedTheme = window.localStorage.getItem(APPLICATION_THEME_STORAGE_KEY);
    return isApplicationTheme(storedTheme) ? storedTheme : null;
  } catch {
    return null;
  }
}

/**
 * Записывает `Stored Application Theme` в контуре общей theme-инфраструктуры клиента.
 * Фиксирует назначение функции на уровне модуля, не меняя границы ответственности.
 */
export function writeStoredApplicationTheme(theme: ApplicationTheme): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(APPLICATION_THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}
