import {useCallback, useMemo} from "react";

import {useApplicationTheme} from "@/shared/theme/application-theme";
import {useApplicationI18n} from "@/shared/i18n";
import {APPLICATION_SHELL_INTERFACE_THEME_OPTIONS} from "../../constants/constants";
import type {
  ApplicationShellInterfaceSettingsPanelViewProps,
  ApplicationShellInterfaceThemeOptionViewModel,
} from "../../types/types";
import type {ApplicationTheme} from "@/shared/theme/application-theme";

/**
 * Собирает состояние, запросы и обработчики для глобального application shell.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function useApplicationShellInterfaceSettingsPanel(): ApplicationShellInterfaceSettingsPanelViewProps {
  const {theme, setTheme} = useApplicationTheme();
  const {t} = useApplicationI18n();
  const labels = t.applicationShell;

  const themeOptions = useMemo<readonly ApplicationShellInterfaceThemeOptionViewModel[]>(
    () =>
      APPLICATION_SHELL_INTERFACE_THEME_OPTIONS.map((option) => ({
        ...option,
        title: labels[option.titleKey],
        isSelected: option.theme === theme,
      })),
    [labels, theme],
  );

  const handleThemeSelect = useCallback(
    (nextTheme: ApplicationTheme) => {
      setTheme(nextTheme);
    },
    [setTheme],
  );

  return {
    themeOptions,
    labels,
    onThemeSelect: handleThemeSelect,
  };
}
