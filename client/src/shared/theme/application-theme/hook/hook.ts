import {useContext} from "react";

import {ApplicationThemeContext} from "../context/context";
import type {ApplicationThemeContextValue} from "../types/types";

/**
 * Собирает состояние, запросы и обработчики для общей theme-инфраструктуры клиента.
 * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
 */
export function useApplicationTheme(): ApplicationThemeContextValue {
  const applicationTheme = useContext(ApplicationThemeContext);

  if (!applicationTheme) {
    throw new Error("useApplicationTheme must be used within ApplicationThemeProvider");
  }

  return applicationTheme;
}
