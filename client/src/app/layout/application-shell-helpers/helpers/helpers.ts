import {
  APPLICATION_SHELL_LABELS,
  APPLICATION_SHELL_ROUTE_PATTERNS,
} from "@/app/layout/application-shell-config";

/**
 * Возвращает `Analysis Session Id` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function getAnalysisSessionId(location: string): string | undefined {
  return location.match(APPLICATION_SHELL_ROUTE_PATTERNS.analysisSessionId)?.[1];
}

/**
 * Проверяет `Create Analysis Route` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function isCreateAnalysisRoute(location: string): boolean {
  return location.split("?")[0] === "/";
}

/**
 * Проверяет `Analysis History Route` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function isAnalysisHistoryRoute(location: string): boolean {
  return APPLICATION_SHELL_ROUTE_PATTERNS.analysisHistory.test(location);
}

/**
 * Проверяет `Analysis Session Route` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function isAnalysisSessionRoute(location: string): boolean {
  return APPLICATION_SHELL_ROUTE_PATTERNS.analysisSession.test(location);
}

/**
 * Проверяет `Requirements Review Route` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function isRequirementsReviewRoute(location: string): boolean {
  return APPLICATION_SHELL_ROUTE_PATTERNS.requirementsReview.test(location);
}

export function isDocumentationLibraryRoute(location: string): boolean {
  return APPLICATION_SHELL_ROUTE_PATTERNS.documentationLibrary.test(location);
}

export function isKnowledgeBaseRoute(location: string): boolean {
  return APPLICATION_SHELL_ROUTE_PATTERNS.knowledgeBase.test(location);
}

/**
 * Определяет `Application Page Label` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function resolveApplicationPageLabel(location: string): string {
  if (isCreateAnalysisRoute(location)) {
    return APPLICATION_SHELL_LABELS.createAnalysisPage;
  }

  if (isAnalysisHistoryRoute(location)) {
    return APPLICATION_SHELL_LABELS.analysisHistoryPage;
  }

  if (isRequirementsReviewRoute(location)) {
    return APPLICATION_SHELL_LABELS.requirementsReviewPage;
  }

  if (isDocumentationLibraryRoute(location)) {
    return APPLICATION_SHELL_LABELS.documentationLibraryPage;
  }

  if (isKnowledgeBaseRoute(location)) {
    return APPLICATION_SHELL_LABELS.knowledgeBasePage;
  }

  if (isAnalysisSessionRoute(location)) {
    return APPLICATION_SHELL_LABELS.analysisSessionPage;
  }

  return APPLICATION_SHELL_LABELS.fallbackPage;
}

/**
 * Формирует `Analysis History Path` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createAnalysisHistoryPath(): string {
  return "/history";
}

export function createDocumentationLibraryPath(): string {
  return "/documentation";
}

export function createKnowledgeBasePath(): string {
  return "/knowledge-base";
}

/**
 * Формирует `Analysis Session Path` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createAnalysisSessionPath(sessionId: string): string {
  return `/?sessionId=${encodeURIComponent(sessionId)}`;
}

/**
 * Формирует `Requirements Review Path` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createRequirementsReviewPath(sessionId: string): string {
  return `/analysis/${sessionId}/review`;
}

/**
 * Игнорирует `Application Shell Action` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function ignoreApplicationShellAction(): undefined {
  return undefined;
}
