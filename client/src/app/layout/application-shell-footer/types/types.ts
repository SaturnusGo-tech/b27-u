import type {ApplicationI18nDictionary} from "@/shared/i18n";

export interface ApplicationShellFooterProps {
  compact: boolean;
  labels: ApplicationI18nDictionary["applicationShell"];
  isApplicationSettingsOpen: boolean;
  onOpenApplicationSettings: () => void;
}
