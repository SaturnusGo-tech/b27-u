import {
  createAnalysisSessionPath,
  createRequirementsReviewPath,
} from "@/app/layout/application-shell-helpers";
import type {ApplicationI18nDictionary} from "@/shared/i18n";

export type ApplicationShellBreadcrumbItem = Readonly<{
  id: string;
  label: string;
  href?: string;
  isCurrent?: boolean;
}>;

/**
 * Собирает `Application Shell Breadcrumb Items` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function buildApplicationShellBreadcrumbItems(params: Readonly<{
  pageLabel: string;
  sessionId: string | null;
  isCreatePage: boolean;
  isAnalysisHistoryPage: boolean;
  isAnalysisSessionPage: boolean;
  isRequirementsReviewPage: boolean;
  isDocumentationLibraryPage: boolean;
  isKnowledgeBasePage: boolean;
  labels: ApplicationI18nDictionary["applicationShell"];
}>): readonly ApplicationShellBreadcrumbItem[] {
  const rootItem: ApplicationShellBreadcrumbItem = {
    id: "root",
    label: params.labels.breadcrumbsRoot,
    href: "/",
  };

  if (params.isCreatePage) {
    return [
      rootItem,
      createCurrentItem("create-analysis", params.labels.createAnalysisPage),
    ];
  }

  if (params.isAnalysisHistoryPage) {
    return [
      rootItem,
      createCurrentItem("analysis-history", params.labels.analysisHistoryPage),
    ];
  }

  if (params.isAnalysisSessionPage) {
    return [
      rootItem,
      createCurrentItem("analysis-session", params.labels.analysisSessionPage),
    ];
  }

  if (params.isRequirementsReviewPage && params.sessionId) {
    return [
      rootItem,
      {
        id: "create-analysis",
        label: params.labels.createAnalysisPage,
        href: "/",
      },
      {
        id: "analysis-session",
        label: params.labels.analysisSessionPage,
        href: createAnalysisSessionPath(params.sessionId),
      },
      createCurrentItem(
        "requirements-review",
        params.labels.requirementsReviewPage,
      ),
    ];
  }

  if (params.isDocumentationLibraryPage) {
    return [
      rootItem,
      createCurrentItem("documentation", params.labels.documentationLibraryPage),
    ];
  }

  if (params.isKnowledgeBasePage) {
    return [
      rootItem,
      createCurrentItem("knowledge-base", params.labels.knowledgeBasePage),
    ];
  }

  return [rootItem, createCurrentItem("fallback-page", params.pageLabel)];
}

function createCurrentItem(
  id: string,
  label: string,
): ApplicationShellBreadcrumbItem {
  return {id, label, isCurrent: true};
}
