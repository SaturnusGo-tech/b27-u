import {MAX_TRACKER_REFERENCES} from "@/modules/analysis-create/constants";
import type {
  CreateAnalysisFormErrors,
  CreateAnalysisRequestCore,
} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

import {CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES} from "../constants/create-analysis-form-validation.constants";
import {isHttpUrl} from "../helpers/create-analysis-form-validation.helpers";

/**
 * Проверяет `Create Analysis Request` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function validateCreateAnalysisRequest(
  request: CreateAnalysisRequestCore,
): CreateAnalysisFormErrors {
  const errors: Record<string, string> = {};

  if (request.trackerReferences.length === 0) {
    errors.trackerReferences =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.trackerReferencesRequired;
  }

  if (request.trackerReferences.length > MAX_TRACKER_REFERENCES) {
    errors.trackerReferences =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.trackerReferencesLimit;
  }

  const knownTrackerReferences = new Set(
    request.trackerReferences.map((reference) => reference.reference),
  );

  if (
    request.documentationBindings.some(
      (binding) => !isHttpUrl(binding.documentationUrl),
    )
  ) {
    errors.documentationBindings =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.documentationBindingUrlInvalid;
  }

  if (
    request.documentationBindings.some(
      (binding) => !knownTrackerReferences.has(binding.trackerReference),
    )
  ) {
    errors.documentationBindings =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.documentationBindingTargetInvalid;
  }

  if (
    request.wikiDocumentation.writeConsent &&
    request.wikiDocumentation.mode !== "draft_only" &&
    !request.wikiDocumentation.targetRootSlug
  ) {
    errors.wikiDocumentation =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.wikiTargetRequired;
  }

  if (
    request.wikiDocumentation.writeConsent &&
    request.wikiDocumentation.mode === "update_existing" &&
    !request.wikiDocumentation.pageSlug
  ) {
    errors.wikiDocumentation =
      CREATE_ANALYSIS_FORM_VALIDATION_MESSAGES.wikiPageSlugRequiredForUpdate;
  }

  return errors;
}
