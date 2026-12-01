import {Text} from "@gravity-ui/uikit";

import "@/modules/requirements-review/styles/review-questions-panel-shell/review-questions-panel-shell.css";
import "@/modules/requirements-review/styles/review-questions-panel-responsive/review-questions-panel-responsive.css";

import {REVIEW_QUESTIONS_PANEL_COPY} from "../constants/constants";
import {buildQuestionCountLabel} from "../helpers/helpers";
import type {ReviewQuestionsPanelProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Questions Panel` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewQuestionsPanel(props: ReviewQuestionsPanelProps) {
  const questionsCount = props.questions.length;

  if (questionsCount === 0) {
    return null;
  }

  const foundLabel = buildQuestionCountLabel(questionsCount);

  return (
    <section className="review-questions-panel">
      <header className="review-questions-panel__header">
        <span className="review-questions-panel__count" aria-label={foundLabel}>
          {questionsCount}
        </span>

        <div className="review-questions-panel__copy">
          <Text
            as="h2"
            variant="subheader-2"
            className="review-questions-panel__title"
          >
            {REVIEW_QUESTIONS_PANEL_COPY.title}
          </Text>

          <Text
            as="p"
            variant="body-1"
            color="secondary"
            className="review-questions-panel__description"
          >
            {foundLabel}
          </Text>
        </div>
      </header>

      <ol className="review-questions-panel__list">
        {props.questions.map((question, index) => (
          <li className="review-questions-panel__item" key={question.id}>
            <button
              type="button"
              className="review-questions-panel__row"
              onClick={() => props.onOpenQuestionDetails(question)}
            >
              <span className="review-questions-panel__rail" aria-hidden="true" />

              <span className="review-questions-panel__index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="review-questions-panel__row-main">
                <strong className="review-questions-panel__question">
                  {question.question}
                </strong>

                <span className="review-questions-panel__rationale">
                  {question.rationale}
                </span>
              </span>

              <span
                className="review-questions-panel__chevron"
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
