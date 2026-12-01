import type {ApplicationI18nDictionary} from "@/shared/i18n";

export interface ApplicationShellAnalysisSettingsPanelProps {
  isRequirementsPanelOpen: boolean;
  labels: ApplicationI18nDictionary["applicationShell"];
  onOpenAnalysisRequirementsPanel: () => void;
}
