import {Button, Dialog, Text, TextInput} from "@gravity-ui/uikit";

import type {AnalysisSessionScopeCollision} from "@/modules/analysis-create/domain/analysis-session-preflight/analysis-session-preflight.types";

import {
  CREATE_ANALYSIS_SESSION_PREFLIGHT_COLLISION_COPY,
  CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY,
} from "../constants/constants";
import type {CreateAnalysisSessionPreflightDialogProps} from "../types/types";

/**
 * Рендерит UI-блок `Analysis Session Preflight Dialog` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisSessionPreflightDialog(
  props: CreateAnalysisSessionPreflightDialogProps,
) {
  const assessment = props.assessment;
  const status = assessment?.status ?? "warning";
  const isBlocked = status === "blocked";
  const title = isBlocked
    ? CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.blockedTitle
    : CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.warningTitleVersion;
  const description = isBlocked
    ? CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.blockedDescription
    : CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.warningDescription;
  const scopesWithCollisions =
    assessment?.scopes.filter((scope) => scope.collisions.length > 0) ?? [];
  const canLaunchAllowedScopes = Boolean(
    assessment && assessment.allowedScopeIds.length > 0 && isBlocked,
  );
  const canOpenExistingSession = Boolean(
    assessment && hasExactActiveDuplicate(assessment.scopes),
  );

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      size="m"
      hasCloseButton
      className="analysis-create-form__session-preflight-dialog-shell"
      modalClassName="analysis-create-form__session-preflight-dialog-modal"
    >
      <Dialog.Header caption={title} />

      <Dialog.Body>
        <div className="analysis-create-form__session-preflight-dialog">
          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="analysis-create-form__session-preflight-description"
          >
            {description}
          </Text>

          {isBlocked ? (
            <div className="analysis-create-form__session-preflight-scopes">
              {scopesWithCollisions.map((scope) => (
                <article
                  key={scope.scopeId}
                  className="analysis-create-form__session-preflight-scope"
                >
                  <div className="analysis-create-form__session-preflight-scope-header">
                    <Text as="span" variant="subheader-2">
                      {scope.trackerKey}
                    </Text>

                    <Text as="span" variant="caption-2" color="secondary">
                      {scope.includeChildTasks
                        ? CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.includeChildrenLabel
                        : CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.directScopeLabel}
                    </Text>
                  </div>

                  <ul className="analysis-create-form__session-preflight-collision-list">
                    {scope.collisions.map((collision) => (
                      <li
                        key={`${scope.scopeId}:${collision.type}:${collision.existingSessionId}`}
                        className="analysis-create-form__session-preflight-collision-item"
                      >
                        <Text as="span" variant="body-1">
                          {CREATE_ANALYSIS_SESSION_PREFLIGHT_COLLISION_COPY[collision.type]}
                        </Text>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <label className="analysis-create-form__session-version-field">
              <Text as="span" variant="caption-2" color="secondary">
                {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.versionFieldLabel}
              </Text>

              <TextInput
                size="l"
                value={props.displayName}
                className="analysis-create-form__session-version-input"
                onUpdate={props.onDisplayNameChange}
              />

              <Text
                as="span"
                variant="caption-2"
                color="secondary"
                className="analysis-create-form__session-version-hint"
              >
                {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.versionFieldHint}
              </Text>
            </label>
          )}

          <div className="analysis-create-form__session-preflight-actions">
            <Button view="flat" size="l" onClick={props.onClose}>
              {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.backButton}
            </Button>

            {canOpenExistingSession ? (
              <Button view="outlined" size="l" onClick={props.onOpenExistingSession}>
                {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.openExistingButton}
              </Button>
            ) : null}

            {canLaunchAllowedScopes ? (
              <Button view="action" size="l" onClick={props.onLaunchAllowedScopes}>
                {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.launchAllowedButton}
              </Button>
            ) : null}

            {!isBlocked ? (
              <Button
                view="action"
                size="l"
                disabled={!props.displayName.trim()}
                onClick={props.onWarningConfirm}
              >
                {CREATE_ANALYSIS_SESSION_PREFLIGHT_DIALOG_COPY.continueButton}
              </Button>
            ) : null}
          </div>
        </div>
      </Dialog.Body>
    </Dialog>
  );
}

function hasExactActiveDuplicate(
  scopes: readonly Readonly<{collisions: readonly AnalysisSessionScopeCollision[]}>[],
): boolean {
  return scopes.some((scope) =>
    scope.collisions.some(
      (collision) => collision.type === "exact_active_duplicate",
    ),
  );
}
