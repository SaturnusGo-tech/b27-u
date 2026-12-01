import {AsideHeader} from "@gravity-ui/navigation";
import {Magnifier} from "@gravity-ui/icons";
import type {PropsWithChildren} from "react";
import {useMemo, useState} from "react";

import "@/app/layout/application-shell-styles";

import {ApplicationShellAnalysisSettingsPanel} from "@/app/layout/application-shell-analysis-settings-panel";
import {ApplicationShellApplicationSettingsPanel} from "@/app/layout/application-shell-application-settings-panel";
import {ApplicationShellFooter} from "@/app/layout/application-shell-footer";
import {createApplicationShellMenuItems} from "@/app/layout/application-shell-menu-items";
import {useApplicationShellModel} from "@/app/layout/application-shell-model";
import {ApplicationShellSearchPopup} from "@/app/layout/application-shell-search-popup";
import {ApplicationShellTopbar} from "@/app/layout/application-shell-topbar";
import sovaLogo from "@/shared/assets/brand/logo/sova.png";
import {useApplicationI18n} from "@/shared/i18n";

/**
 * Рендерит UI-блок `Application Shell` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationShell({children}: PropsWithChildren) {
  const model = useApplicationShellModel();
  const {t} = useApplicationI18n();
  const labels = t.applicationShell;
  const [searchOpen, setSearchOpen] = useState(false);

  const menuItems = useMemo(
    () =>
      createApplicationShellMenuItems({
        isCreatePage: model.isCreatePage,
        hasActiveAnalysis: model.hasActiveAnalysis,
        location: model.location,
        navigate: model.navigate,
        labels,
      }),
    [
      labels,
      model.hasActiveAnalysis,
      model.isCreatePage,
      model.location,
      model.navigate,
    ],
  );

  const asideClassName = model.compact
    ? "sova-shell__aside sova-shell__aside--compact"
    : "sova-shell__aside";
  const isSettingsPanelOpen =
    model.isAnalysisSettingsOpen || model.isApplicationSettingsOpen;
  const isSettingsPanelWide =
    model.isRequirementsPanelOpen ||
    model.isInterfacePanelOpen ||
    model.isLanguagePanelOpen;
  const panelClassName = isSettingsPanelWide
    ? "sova-shell__settings-panel-container sova-shell__settings-panel-container--wide"
    : "sova-shell__settings-panel-container";

  const settingsPanelContent = useMemo(() => {
    if (model.isApplicationSettingsOpen) {
      return (
        <ApplicationShellApplicationSettingsPanel
          isInterfacePanelOpen={model.isInterfacePanelOpen}
          isLanguagePanelOpen={model.isLanguagePanelOpen}
          labels={labels}
          onOpenApplicationInterfacePanel={
            model.openApplicationInterfacePanel
          }
          onOpenApplicationLanguagePanel={
            model.openApplicationLanguagePanel
          }
        />
      );
    }

    if (model.isAnalysisSettingsOpen) {
      return (
        <ApplicationShellAnalysisSettingsPanel
          isRequirementsPanelOpen={model.isRequirementsPanelOpen}
          labels={labels}
          onOpenAnalysisRequirementsPanel={model.openAnalysisRequirementsPanel}
        />
      );
    }

    return null;
  }, [
    labels,
    model.isAnalysisSettingsOpen,
    model.isApplicationSettingsOpen,
    model.isInterfacePanelOpen,
    model.isLanguagePanelOpen,
    model.isRequirementsPanelOpen,
    model.openAnalysisRequirementsPanel,
    model.openApplicationInterfacePanel,
    model.openApplicationLanguagePanel,
  ]);

  return (
    <div className="sova-shell">
      <AsideHeader
        className={asideClassName}
        compact={model.compact}
        onChangeCompact={model.setCompact}
        headerDecoration
        collapseTitle={labels.collapseNavigation}
        expandTitle={labels.expandNavigation}
        subheaderItems={[{
          id: "workspace-search",
          title: labels.globalSearch,
          icon: Magnifier,
          onItemClick: () => setSearchOpen(!searchOpen),
          popupVisible: searchOpen,
          onOpenChangePopup: setSearchOpen,
          renderPopupContent: () => (
            <ApplicationShellSearchPopup title={labels.globalSearch} placeholder={labels.globalSearchPlaceholder} />
          ),
        }]}
        logo={{
          text: labels.logoText,
          textSize: 18,
          iconSrc: sovaLogo,
          iconSize: 40,
          iconClassName: "sova-shell__brand-logo",
          href: "/",
          onClick: model.handleLogoClick,
        }}
        menuItems={menuItems}
        panelItems={[{
          id: "settings",
          className: panelClassName,
          open: isSettingsPanelOpen,
          children: settingsPanelContent,
        }]}
        onClosePanel={model.closeAllSettingsPanels}
        renderFooter={() => (
          <ApplicationShellFooter
            compact={model.compact}
            isApplicationSettingsOpen={model.isApplicationSettingsOpen}
            labels={labels}
            onOpenApplicationSettings={model.openApplicationSettingsIndexPanel}
          />
        )}
        renderContent={() => (
          <ApplicationShellTopbar
            pageLabel={model.pageLabel}
            isCreatePage={model.isCreatePage}
            isAnalysisHistoryPage={model.isAnalysisHistoryPage}
            isAnalysisSessionPage={model.isAnalysisSessionPage}
            isRequirementsReviewPage={model.isRequirementsReviewPage}
            isDocumentationLibraryPage={model.isDocumentationLibraryPage}
            isKnowledgeBasePage={model.isKnowledgeBasePage}
            labels={labels}
          >
            {children}
          </ApplicationShellTopbar>
        )}
      />
    </div>
  );
}
