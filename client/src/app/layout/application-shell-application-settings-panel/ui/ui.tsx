import {Globe, Sliders} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";

import {ApplicationShellInterfaceSettingsPanel} from "@/app/layout/application-shell-interface-settings-panel";
import {ApplicationShellLanguageSettingsPanel} from "@/app/layout/application-shell-language-settings-panel";
import type {ApplicationShellApplicationSettingsPanelProps} from "../types/types";

/**
 * Рендерит UI-блок `Application Shell Application Settings Panel` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationShellApplicationSettingsPanel({
  isInterfacePanelOpen,
  isLanguagePanelOpen,
  labels,
  onOpenApplicationInterfacePanel,
  onOpenApplicationLanguagePanel,
}: ApplicationShellApplicationSettingsPanelProps) {
  const interfaceActiveClassName = isInterfacePanelOpen
    ? " sova-shell__settings-index-item--active"
    : "";
  const languageActiveClassName = isLanguagePanelOpen
    ? " sova-shell__settings-index-item--active"
    : "";

  return (
    <div className="sova-shell__settings-cascade">
      <aside
        className="sova-shell__settings-cascade-index"
        aria-label={labels.applicationSettingsAriaLabel}
      >
        <div className="sova-shell__settings-index-panel">
          <header className="sova-shell__settings-index-header">
            <Text as="span" variant="subheader-2">
              {labels.applicationSettings}
            </Text>
          </header>

          <div className="sova-shell__settings-index-content">
            <Text
              as="span"
              variant="caption-2"
              color="secondary"
              className="sova-shell__settings-index-section-title"
            >
              {labels.commonSection}
            </Text>

            <nav
              className="sova-shell__settings-index-list"
              aria-label={
                labels.applicationSettingsNavAriaLabel
              }
            >
              <button
                type="button"
                className={`sova-shell__settings-index-item${interfaceActiveClassName}`}
                aria-pressed={isInterfacePanelOpen}
                onClick={onOpenApplicationInterfacePanel}
              >
                <Icon
                  data={Sliders}
                  size={18}
                  className="sova-shell__settings-index-item-icon"
                />

                <Text
                  as="span"
                  variant="body-2"
                  className="sova-shell__settings-index-item-title"
                >
                  {labels.interfaceSettings}
                </Text>
              </button>

              <button
                type="button"
                className={`sova-shell__settings-index-item${languageActiveClassName}`}
                aria-pressed={isLanguagePanelOpen}
                onClick={onOpenApplicationLanguagePanel}
              >
                <Icon
                  data={Globe}
                  size={18}
                  className="sova-shell__settings-index-item-icon"
                />

                <Text
                  as="span"
                  variant="body-2"
                  className="sova-shell__settings-index-item-title"
                >
                  {labels.languageSettings}
                </Text>
              </button>
            </nav>
          </div>
        </div>
      </aside>

      {isInterfacePanelOpen ? <ApplicationShellInterfaceSettingsPanel /> : null}

      {isLanguagePanelOpen ? (
        <ApplicationShellLanguageSettingsPanel labels={labels} />
      ) : null}
    </div>
  );
}
