import {FileText} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";

import {
  APPLICATION_SHELL_IDS,
} from "@/app/layout/application-shell-config";
import type {ApplicationShellAnalysisSettingsPanelProps} from "../types/types";

/**
 * Рендерит UI-блок `Application Shell Analysis Settings Panel` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationShellAnalysisSettingsPanel({
  isRequirementsPanelOpen,
  labels,
  onOpenAnalysisRequirementsPanel,
}: ApplicationShellAnalysisSettingsPanelProps) {
  const activeClassName = isRequirementsPanelOpen
    ? " sova-shell__settings-index-item--active"
    : "";

  return (
    <div className="sova-shell__settings-cascade">
      <aside
        className="sova-shell__settings-cascade-index"
        aria-label={labels.analysisSettingsAriaLabel}
      >
        <div className="sova-shell__settings-index-panel">
          <header className="sova-shell__settings-index-header">
            <Text as="span" variant="subheader-2">
              {labels.analysisSettings}
            </Text>
          </header>

          <div className="sova-shell__settings-index-content">
            <Text
              as="span"
              variant="caption-2"
              color="secondary"
              className="sova-shell__settings-index-section-title"
            >
              {labels.configurationSection}
            </Text>

            <nav
              className="sova-shell__settings-index-list"
              aria-label={
                labels.requirementsConfigurationNavAriaLabel
              }
            >
              <button
                type="button"
                className={`sova-shell__settings-index-item${activeClassName}`}
                aria-pressed={isRequirementsPanelOpen}
                onClick={onOpenAnalysisRequirementsPanel}
              >
                <Icon
                  data={FileText}
                  size={18}
                  className="sova-shell__settings-index-item-icon"
                />

                <span className="sova-shell__settings-index-item-copy">
                  <Text
                    as="span"
                    variant="body-2"
                    className="sova-shell__settings-index-item-title"
                  >
                    {labels.requirementsConfiguration}
                  </Text>

                  <Text
                    as="span"
                    variant="caption-2"
                    color="secondary"
                    className="sova-shell__settings-index-item-subtitle"
                  >
                    {labels.requirementsConfigurationHint}
                  </Text>
                </span>
              </button>
            </nav>
          </div>
        </div>
      </aside>

      {isRequirementsPanelOpen ? (
        <section className="sova-shell__settings-cascade-detail">
          <div
            id={APPLICATION_SHELL_IDS.analysisRequirementsPanelSlot}
            className="sova-shell__settings-detail-panel-slot"
          />
        </section>
      ) : null}
    </div>
  );
}
