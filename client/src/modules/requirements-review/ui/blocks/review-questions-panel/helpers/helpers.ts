import {REVIEW_QUESTIONS_PANEL_COPY} from "../constants/constants";

/**
 * Собирает `Question Count Label` для повторного использования внутри экрана review требований.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function buildQuestionCountLabel(count: number): string {
  return `${REVIEW_QUESTIONS_PANEL_COPY.foundPrefix} ${count} ${resolveQuestionWord(count)}`;
}

function resolveQuestionWord(count: number): string {
  const remainder100 = count % 100;
  const remainder10 = count % 10;

  if (remainder100 >= 11 && remainder100 <= 14) {
    return REVIEW_QUESTIONS_PANEL_COPY.foundSuffixMany;
  }

  if (remainder10 === 1) {
    return REVIEW_QUESTIONS_PANEL_COPY.foundSuffixSingle;
  }

  if (remainder10 >= 2 && remainder10 <= 4) {
    return REVIEW_QUESTIONS_PANEL_COPY.foundSuffixFew;
  }

  return REVIEW_QUESTIONS_PANEL_COPY.foundSuffixMany;
}
