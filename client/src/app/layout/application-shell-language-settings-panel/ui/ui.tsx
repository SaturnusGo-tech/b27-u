import {Text} from "@gravity-ui/uikit";

import {
  APPLICATION_LANGUAGE_OPTIONS,
  useApplicationI18n,
} from "@/shared/i18n";
import type {ApplicationShellLanguageSettingsPanelProps} from "../types/types";

export function ApplicationShellLanguageSettingsPanel({
  labels,
}: ApplicationShellLanguageSettingsPanelProps) {
  const {language, setLanguage} = useApplicationI18n();

  return (
    <section className="sova-shell__settings-cascade-detail">
      <div className="sova-shell__settings-interface-panel">
        <header className="sova-shell__settings-interface-header">
          <Text as="span" variant="subheader-2">
            {labels.languageTitle}
          </Text>

          <Text as="span" variant="body-2" color="secondary">
            {labels.languageDescription}
          </Text>
        </header>

        <div className="sova-shell__settings-interface-content">
          <section className="sova-shell__appearance-settings">
            <div className="sova-shell__appearance-theme-row">
              <Text
                as="span"
                variant="body-2"
                className="sova-shell__appearance-theme-label"
              >
                {labels.languageLabel}
              </Text>

              <div
                className="sova-shell__appearance-theme-segment"
                role="radiogroup"
                aria-label={labels.languageLabel}
              >
                {APPLICATION_LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={language === option.value}
                    className={
                      language === option.value
                        ? "sova-shell__appearance-theme-segment-item sova-shell__appearance-theme-segment-item--selected"
                        : "sova-shell__appearance-theme-segment-item"
                    }
                    onClick={() => setLanguage(option.value)}
                  >
                    {option.content}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
