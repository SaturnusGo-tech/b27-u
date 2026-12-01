import type {AnalysisSessionPreflightAssessment} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";
import type {CreateAnalysisRequest} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

/**
 * Исключает `Blocked Analysis Scopes` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function omitBlockedAnalysisScopes(
  request: CreateAnalysisRequest,
  preflight: AnalysisSessionPreflightAssessment,
): CreateAnalysisRequest | null {
  const blockedReferences = new Set(
    preflight.scopes
      .filter((scope) => preflight.blockedScopeIds.includes(scope.scopeId))
      .map((scope) => scope.trackerReference.trim()),
  );
  const trackerReferences = request.trackerReferences.filter(
    (reference) => !blockedReferences.has(reference.reference.trim()),
  );

  if (trackerReferences.length === 0) {
    return null;
  }

  const allowedReferences = new Set(
    trackerReferences.map((reference) => reference.reference.trim()),
  );

  return {
    ...request,
    trackerReferences,
    documentationBindings: request.documentationBindings.filter((binding) =>
      allowedReferences.has(binding.trackerReference.trim()),
    ),
  };
}

/**
 * Находит `First Active Duplicate Session Id` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function findFirstActiveDuplicateSessionId(
  preflight: AnalysisSessionPreflightAssessment,
): string | null {
  for (const scope of preflight.scopes) {
    const collision = scope.collisions.find(
      (candidate) => candidate.type === "exact_active_duplicate",
    );

    if (collision) {
      return collision.existingSessionId;
    }
  }

  return null;
}
