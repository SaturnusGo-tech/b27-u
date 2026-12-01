import type {ApplicationI18nDictionary} from "@/shared/i18n";

export interface CreateApplicationShellMenuItemsParams {
  isCreatePage: boolean;
  hasActiveAnalysis: boolean;
  location: string;
  navigate: (path: string) => void;
  labels: ApplicationI18nDictionary["applicationShell"];
}
