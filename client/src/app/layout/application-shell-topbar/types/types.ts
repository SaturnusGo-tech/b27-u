import type {ReactNode} from "react";
import type {ApplicationI18nDictionary} from "@/shared/i18n";

export interface ApplicationShellTopbarProps {
  pageLabel: string;
  isCreatePage: boolean;
  isAnalysisHistoryPage: boolean;
  isAnalysisSessionPage: boolean;
  isRequirementsReviewPage: boolean;
  isDocumentationLibraryPage: boolean;
  isKnowledgeBasePage: boolean;
  labels: ApplicationI18nDictionary["applicationShell"];
  children: ReactNode;
}
