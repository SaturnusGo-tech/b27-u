import type {
  AnalysisSessionDocumentationBinding,
  AnalysisSessionStatus,
} from "@/modules/analysis-session/domain/analysis-session/analysis-session.types";
import type {AnalysisScopeResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import type {
  AnalysisScopeProgressDocumentationLink,
  AnalysisScopeProgressItem,
  AnalysisScopeProgressStatus,
} from "@/modules/analysis-session/domain/analysis-scope-progress/analysis-scope-progress.types";
import type {ProgressEvent} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

/**
 * Собирает агрегированный прогресс по scope анализа из серверного состояния и накопленных стрим-событий.
 * Держит предметную подготовку данных вне UI и репозитория, сохраняя границы модуля явными.
 */
export function buildAnalysisScopeProgress(
  events: readonly ProgressEvent[],
  sessionStatus: AnalysisSessionStatus | undefined,
  documentationBindings: readonly AnalysisSessionDocumentationBinding[],
  resultScopes: readonly AnalysisScopeResultArtifact[] = [],
): readonly AnalysisScopeProgressItem[] {
  const documentationLinksByTrackerReference = groupDocumentationLinks(
    documentationBindings,
  );
  const resultScopesById = new Map(
    resultScopes.map((scope) => [scope.scopeId, scope] as const),
  );
  const scopes = new Map<string, AnalysisScopeProgressItem>();

  for (const event of events) {
    const scope = readScopePayload(event);
    if (!scope) continue;

    const current = scopes.get(scope.scopeId);
    const resultScope = resultScopesById.get(scope.scopeId);
    const nextStatus = resolveStatus(event.eventType, current?.status);

    scopes.set(scope.scopeId, {
      ...scope,
      trackerTitle:
        scope.trackerTitle ?? current?.trackerTitle ?? resultScope?.trackerTitle ?? null,
      documentationLinks:
        documentationLinksByTrackerReference.get(scope.trackerReference) ?? [],
      status: nextStatus,
    });
  }

  for (const resultScope of resultScopes) {
    if (scopes.has(resultScope.scopeId)) continue;

    scopes.set(resultScope.scopeId, {
      scopeId: resultScope.scopeId,
      scopeIndex: resultScope.scopeIndex,
      scopesTotal: resultScope.scopesTotal,
      trackerKey: resultScope.trackerKey,
      trackerReference: resultScope.trackerReference,
      trackerTitle: resultScope.trackerTitle,
      documentationCount: resultScope.documentationCount,
      documentationLinks:
        documentationLinksByTrackerReference.get(resultScope.trackerReference) ?? [],
      status: "completed",
    });
  }

  return [...scopes.values()]
    .map((scope) => markTerminalScope(scope, sessionStatus))
    .sort((left, right) => left.scopeIndex - right.scopeIndex);
}

function groupDocumentationLinks(
  documentationBindings: readonly AnalysisSessionDocumentationBinding[],
): ReadonlyMap<string, readonly AnalysisScopeProgressDocumentationLink[]> {
  const grouped = new Map<string, AnalysisScopeProgressDocumentationLink[]>();

  for (const binding of documentationBindings) {
    const current = grouped.get(binding.trackerReference) ?? [];
    current.push({documentationUrl: binding.documentationUrl});
    grouped.set(binding.trackerReference, current);
  }

  return grouped;
}

function markTerminalScope(
  scope: AnalysisScopeProgressItem,
  sessionStatus: AnalysisSessionStatus | undefined,
): AnalysisScopeProgressItem {
  if (scope.status !== "running") {
    return scope;
  }

  if (sessionStatus === "failed") {
    return {...scope, status: "failed"};
  }

  if (sessionStatus === "cancelled") {
    return {...scope, status: "cancelled"};
  }

  return scope;
}

function resolveStatus(
  eventType: ProgressEvent["eventType"],
  currentStatus: AnalysisScopeProgressStatus | undefined,
): AnalysisScopeProgressStatus {
  if (eventType === "analysis_scope_completed") return "completed";
  if (eventType === "analysis_scope_started") return "running";
  return currentStatus ?? "pending";
}

function readScopePayload(
  event: ProgressEvent,
): Omit<AnalysisScopeProgressItem, "documentationLinks" | "status"> | null {
  const payload = event.payload;
  if (!payload) return null;

  const {
    scopeId,
    scopeIndex,
    scopesTotal,
    trackerKey,
    trackerReference,
    trackerTitle,
    documentationCount,
  } = payload;

  if (
    typeof scopeId !== "string" ||
    typeof scopeIndex !== "number" ||
    typeof scopesTotal !== "number" ||
    typeof trackerKey !== "string" ||
    typeof trackerReference !== "string" ||
    typeof documentationCount !== "number"
  ) {
    return null;
  }

  return {
    scopeId,
    scopeIndex,
    scopesTotal,
    trackerKey,
    trackerReference,
    trackerTitle: typeof trackerTitle === "string" && trackerTitle.trim() ? trackerTitle : null,
    documentationCount,
  };
}
