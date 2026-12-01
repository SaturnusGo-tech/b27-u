import {useEffect, useState} from "react";
import {ThumbsDown, ThumbsUp} from "lucide-react";

import type {
  ReviewFeedbackItemKind,
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";
import "./review-item-feedback-control.css";

type ReviewItemFeedbackControlProps = Readonly<{
  sessionId: string;
  scopeId: string;
  itemId: string;
  itemKind: ReviewFeedbackItemKind;
  sectionKey: string | null;
  itemTitle: string;
  itemExcerpt: string;
  feedback: ReviewItemFeedback | null;
  errorMessage: string | null;
  onSubmit: (input: UpsertReviewItemFeedbackRequest) => void;
}>;

const NEGATIVE_REASON_OPTIONS = [
  {code: "not_grounded", label: "Не подтверждается источниками"},
  {code: "too_generic", label: "Слишком общий вывод"},
  {code: "missed_context", label: "Пропущен важный контекст"},
  {code: "wrong_priority", label: "Неверный приоритет"},
  {code: "duplicate", label: "Дублирует другой пункт"},
  {code: "needs_manual_review", label: "Нужна ручная проверка"},
] as const;

export function ReviewItemFeedbackControl(
  props: ReviewItemFeedbackControlProps,
) {
  const [isNegativeOpen, setIsNegativeOpen] = useState(false);
  const [selectedReasons, setSelectedReasons] = useState<readonly string[]>(
    props.feedback?.reasonCodes ?? [],
  );
  const [comment, setComment] = useState(props.feedback?.comment ?? "");

  useEffect(() => {
    setSelectedReasons(props.feedback?.reasonCodes ?? []);
    setComment(props.feedback?.comment ?? "");
  }, [props.feedback?.comment, props.feedback?.itemId, props.feedback?.reasonCodes]);

  const submitPositive = (): void => {
    setIsNegativeOpen(false);
    props.onSubmit({
      sessionId: props.sessionId,
      scopeId: props.scopeId,
      itemId: props.itemId,
      itemKind: props.itemKind,
      sectionKey: props.sectionKey,
      vote: "positive",
      reasonCodes: [],
      comment: "",
      itemTitle: props.itemTitle,
      itemExcerpt: props.itemExcerpt,
    });
  };

  const submitNegative = (): void => {
    props.onSubmit({
      sessionId: props.sessionId,
      scopeId: props.scopeId,
      itemId: props.itemId,
      itemKind: props.itemKind,
      sectionKey: props.sectionKey,
      vote: "negative",
      reasonCodes: selectedReasons,
      comment,
      itemTitle: props.itemTitle,
      itemExcerpt: props.itemExcerpt,
    });
  };

  const toggleReason = (code: string): void => {
    setSelectedReasons((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code],
    );
  };

  return (
    <div className="review-item-feedback">
      <div className="review-item-feedback__actions" aria-label="Оценка ответа SOVA">
        <button
          type="button"
          className={resolveFeedbackButtonClassName(
            props.feedback?.vote === "positive",
            "positive",
          )}
          aria-pressed={props.feedback?.vote === "positive"}
          onClick={submitPositive}
        >
          <ThumbsUp size={15} strokeWidth={2} absoluteStrokeWidth />
          <span>Хороший ответ</span>
        </button>

        <button
          type="button"
          className={resolveFeedbackButtonClassName(
            props.feedback?.vote === "negative",
            "negative",
          )}
          aria-pressed={props.feedback?.vote === "negative"}
          onClick={() => setIsNegativeOpen((value) => !value)}
        >
          <ThumbsDown size={15} strokeWidth={2} absoluteStrokeWidth />
          <span>Плохой ответ</span>
        </button>
      </div>

      {isNegativeOpen ? (
        <div className="review-item-feedback__negative-panel">
          <span className="review-item-feedback__negative-title">
            Что не так с этим пунктом?
          </span>

          <div className="review-item-feedback__reason-list">
            {NEGATIVE_REASON_OPTIONS.map((option) => (
              <button
                type="button"
                key={option.code}
                className={
                  selectedReasons.includes(option.code)
                    ? "review-item-feedback__reason review-item-feedback__reason--selected"
                    : "review-item-feedback__reason"
                }
                onClick={() => toggleReason(option.code)}
              >
                <span className="review-item-feedback__reason-dot" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <textarea
            className="review-item-feedback__comment"
            value={comment}
            rows={3}
            maxLength={4_000}
            placeholder="Можно коротко описать, что нужно исправить в ответе"
            onChange={(event) => setComment(event.target.value)}
          />

          <button
            type="button"
            className="review-item-feedback__submit-negative"
            onClick={submitNegative}
          >
            Сохранить оценку
          </button>
        </div>
      ) : null}

      {props.errorMessage ? (
        <span className="review-item-feedback__error">
          {props.errorMessage}
        </span>
      ) : null}
    </div>
  );
}

function resolveFeedbackButtonClassName(
  isActive: boolean,
  tone: "positive" | "negative",
): string {
  return isActive
    ? `review-item-feedback__button review-item-feedback__button--${tone} review-item-feedback__button--active`
    : `review-item-feedback__button review-item-feedback__button--${tone}`;
}
