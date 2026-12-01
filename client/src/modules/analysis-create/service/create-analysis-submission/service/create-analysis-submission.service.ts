import type {CreateAnalysisRequestCore} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {validateCreateAnalysisRequest} from "@/modules/analysis-create/service/create-analysis-form-validation";
import {parseDocumentationReferenceDraft} from "@/modules/analysis-create/service/documentation-reference-input/documentation-reference-input.service";
import {parseTrackerReferenceDraft} from "@/modules/analysis-create/service/tracker-reference-input/tracker-reference-input.service";

import {CREATE_ANALYSIS_SUBMISSION_MESSAGES} from "../constants/create-analysis-submission.constants";
import {createAnalysisIdempotencyKey} from "../helpers/create-analysis-submission.helpers";
import type {
  PrepareCreateAnalysisSubmissionInput,
  PrepareCreateAnalysisSubmissionResult,
} from "../types/create-analysis-submission.types";

/**
 * Подготавливает `Create Analysis Submission` для сценария запуска анализа.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function prepareCreateAnalysisSubmission(
  input: PrepareCreateAnalysisSubmissionInput,
): PrepareCreateAnalysisSubmissionResult {
  const draftReferences = parseTrackerReferenceDraft(input.trackerDraft);
  const draftDocumentationUrls = parseDocumentationReferenceDraft(
    input.documentationDraft,
  );

  const validationMessages: string[] = [];

  if (draftReferences.length > 0) {
    validationMessages.push(
      CREATE_ANALYSIS_SUBMISSION_MESSAGES.trackerDraftRequiresConfirmation,
    );
  }

  if (draftDocumentationUrls.length > 0) {
    validationMessages.push(
      CREATE_ANALYSIS_SUBMISSION_MESSAGES.documentationDraftRequiresConfirmation,
    );
  }

  const requestCore: CreateAnalysisRequestCore = {
    displayName: null,
    trackerReferences: input.trackerReferences,
    documentationBindings: input.documentationBindings.map((binding) => ({
      documentationUrl: binding.documentationUrl,
      trackerReference: binding.trackerReference,
    })),
    mode: input.mode,
    modelSelection: input.modelSelection,
    language: input.language,
    ...(input.templateCode ? {templateCode: input.templateCode} : {}),
    populateTrackerTask: input.populateTrackerTask,
    publishTestCasesToTms: input.publishTestCasesToTms,
    wikiDocumentation: input.wikiDocumentation,
  };

  const validationErrors = validateCreateAnalysisRequest(requestCore);

  validationMessages.push(
    ...Object.values(validationErrors).filter(
      (message): message is string => Boolean(message),
    ),
  );

  if (validationMessages.length > 0) {
    return {
      status: "invalid",
      validationMessages,
    };
  }

  return {
    status: "ready",
    submission: {
      request: {
        ...requestCore,
        idempotencyKey: createAnalysisIdempotencyKey(),
      },
    },
  };
}
