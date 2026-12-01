import {FileText} from "@gravity-ui/icons";
import {Icon, Popover, Text} from "@gravity-ui/uikit";

import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
import {parseReviewAnalyticsFocusRichText} from "@/modules/requirements-review/service";
import {ReviewAnalyticsFocusRichText} from "@/modules/requirements-review/ui/items/review-analytics-focus-rich-text";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

import type {ReviewEvidenceReferenceItemProps} from "../types/types";

/**
 * Рендерит UI-блок `Review Evidence Reference Item` в составе экрана review требований.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ReviewEvidenceReferenceItem(
  props: ReviewEvidenceReferenceItemProps,
) {
  const asset = resolveDocumentationSourceBrandAsset(
    props.reference.sourceKind,
  );
  const quote = props.reference.quote?.trim() ?? "";
  const hasTableQuote = shouldRenderQuoteAsTable(quote);
  const safeHref = sanitizeExternalHref(props.reference.href);

  const content = (
    <>
      <span
        className="review-evidence-reference-list__brand"
        aria-hidden="true"
      >
        {asset ? (
          <img
            alt=""
            src={asset}
            className="review-evidence-reference-list__logo"
          />
        ) : (
          <Icon
            data={FileText}
            size={24}
            className="review-evidence-reference-list__fallback-icon"
          />
        )}
      </span>

      <div className="review-evidence-reference-list__copy">
        <Text
          as="span"
          variant="body-1"
          className="review-evidence-reference-list__label"
        >
          {props.reference.label}
        </Text>

        {quote ? (
          <div
            className={
              hasTableQuote
                ? "review-evidence-reference-list__quote-table"
                : "review-evidence-reference-list__quote-rich"
            }
          >
            <ReviewAnalyticsFocusRichText
              text={quote}
              tone="quote"
            />
          </div>
        ) : null}
      </div>

      {safeHref ? (
        <span
          aria-hidden="true"
          className="review-evidence-reference-list__chevron"
        />
      ) : null}
    </>
  );

  const sourceItem = safeHref ? (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className="review-evidence-reference-list__item review-evidence-reference-list__item--link"
      aria-label={`Открыть подтверждающий источник ${props.reference.label}`}
    >
      {content}
    </a>
  ) : (
    <div className="review-evidence-reference-list__item review-evidence-reference-list__item--static">
      {content}
    </div>
  );

  if (!quote) {
    return sourceItem;
  }

  return (
    <Popover
      placement={["top", "bottom"]}
      offset={12}
      hasArrow
      openDelay={120}
      closeDelay={110}
      enableSafePolygon
      className="review-evidence-reference-list__popover"
      content={
        <div className="review-evidence-reference-list__popover-content">
          <Text
            as="span"
            variant="subheader-1"
            className="review-evidence-reference-list__popover-title"
          >
            {props.reference.label}
          </Text>

          <ReviewAnalyticsFocusRichText text={quote} tone="quote" />
        </div>
      }
    >
      {sourceItem}
    </Popover>
  );
}

function shouldRenderQuoteAsTable(value: string | null): boolean {
  if (!value?.includes("|")) {
    return false;
  }

  return parseReviewAnalyticsFocusRichText(value).some(
    (segment) => segment.kind === "table",
  );
}
