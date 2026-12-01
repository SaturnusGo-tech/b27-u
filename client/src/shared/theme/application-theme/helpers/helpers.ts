   import {
    APPLICATION_THEME_DATA_ATTRIBUTE,
    APPLICATION_THEME_SYSTEM_MEDIA_QUERY,
    APPLICATION_THEME_VALUES,
    DEFAULT_APPLICATION_THEME,
    DEFAULT_RESOLVED_APPLICATION_THEME,
  } from "../constants/constants";
  import type {
    ApplicationTheme,
    ResolvedApplicationTheme,
  } from "../types/types";
  
  /**
   * Проверяет `Application Theme` для повторного использования внутри общей theme-инфраструктуры клиента.
   * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
   */
  export function isApplicationTheme(value: unknown): value is ApplicationTheme {
    return (
      typeof value === "string" &&
      APPLICATION_THEME_VALUES.includes(value as ApplicationTheme)
    );
  }
  
  /**
   * Возвращает `System Resolved Application Theme` для повторного использования внутри общей theme-инфраструктуры клиента.
   * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
   */
  export function getSystemResolvedApplicationTheme(): ResolvedApplicationTheme {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return DEFAULT_RESOLVED_APPLICATION_THEME;
    }
  
    return window.matchMedia(APPLICATION_THEME_SYSTEM_MEDIA_QUERY).matches
      ? "dark"
      : "light";
  }
  
  /**
   * Определяет `Application Theme` для повторного использования внутри общей theme-инфраструктуры клиента.
   * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
   */
  export function resolveApplicationTheme(
    theme: ApplicationTheme,
    systemTheme: ResolvedApplicationTheme = getSystemResolvedApplicationTheme(),
  ): ResolvedApplicationTheme {
    return theme === "system" ? systemTheme : theme;
  }
  
  /**
   * Применяет `Resolved Application Theme To Document` для повторного использования внутри общей theme-инфраструктуры клиента.
   * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
   */
  export function applyResolvedApplicationThemeToDocument(
    theme: ResolvedApplicationTheme,
  ): void {
    if (typeof document === "undefined") {
      return;
    }
  
    document.documentElement.dataset[APPLICATION_THEME_DATA_ATTRIBUTE] = theme;
    document.documentElement.style.colorScheme = theme;
  }
  
  /**
   * Возвращает `Default Application Theme` для повторного использования внутри общей theme-инфраструктуры клиента.
   * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
   */
  export function getDefaultApplicationTheme(): ApplicationTheme {
    return DEFAULT_APPLICATION_THEME;
  }