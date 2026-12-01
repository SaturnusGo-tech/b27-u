import type {ApplicationI18nDictionary} from "@/shared/i18n";

export interface ApplicationShellApplicationSettingsPanelProps {
  isInterfacePanelOpen: boolean;
  isLanguagePanelOpen: boolean;
  labels: ApplicationI18nDictionary["applicationShell"];
  onOpenApplicationInterfacePanel: () => void;
  onOpenApplicationLanguagePanel: () => void;
}
