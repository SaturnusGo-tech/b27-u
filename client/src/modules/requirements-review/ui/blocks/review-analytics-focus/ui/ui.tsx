import {ChevronDown} from "@gravity-ui/icons";
import {Icon, Text} from "@gravity-ui/uikit";
import {useState} from "react";

import type {
  ReviewAnalyticsFocusFieldLabels,
  ReviewAnalyticsFocusItem,
} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import "@/modules/requirements-review/styles/review-analytics-focus/review-analytics-focus.css";
import {ReviewAnalyticsFocusEvidenceList} from "@/modules/requirements-review/ui/items/review-analytics-focus-evidence-list";
import {ReviewAnalyticsFocusRichText} from "@/modules/requirements-review/ui/items/review-analytics-focus-rich-text";

import type {ReviewAnalyticsFocusProps} from "../types/types";

export function ReviewAnalyticsFocus(props: ReviewAnalyticsFocusProps) {
  const focus = props.focus;
  const [expandedGroupIds, setExpandedGroupIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  if (!focus || focus.groups.length === 0) {
    return null;
  }

  const toggleGroup = (groupId: string) => {
    setExpandedGroupIds((current) => {
      const next = new Set(current);

      if (next.has(groupId)) {
        next.delete(groupId);
      } else {
        next.add(groupId);
      }

      return next;
    });
  };

  return (
    <section className="review-analytics-focus">
      <header className="review-analytics-focus__header">
        <Text as="h2" variant="subheader-2" className="review-analytics-focus__title">
          {focus.title}
        </Text>

        <Text
          as="p"
          variant="body-1"
          color="secondary"
          className="review-analytics-focus__subtitle"
        >
          {focus.subtitle}
        </Text>
      </header>

      <div className="review-analytics-focus__groups">
        {focus.groups.map((group) => {
          const isExpanded = expandedGroupIds.has(group.id);
          const contentId = `review-analytics-focus-group-${group.id}`;

          return (
            <section
              className={`review-analytics-focus__group ${
                isExpanded ? "review-analytics-focus__group--expanded" : ""
              }`}
              key={group.id}
            >
              <header className="review-analytics-focus__group-header">
                <button
                  type="button"
                  className="review-analytics-focus__group-toggle"
                  aria-expanded={isExpanded}
                  aria-controls={contentId}
                  onClick={() => toggleGroup(group.id)}
                >
                  <Icon
                    data={ChevronDown}
                    size={15}
                    className="review-analytics-focus__group-chevron"
                  />
                  <span className="review-analytics-focus__group-title">
                    {group.title}
                  </span>
                </button>

                {isExpanded ? (
                  <Text
                    as="p"
                    variant="body-1"
                    color="secondary"
                    className="review-analytics-focus__group-subtitle"
                  >
                    {group.subtitle}
                  </Text>
                ) : null}
              </header>

              <div
                id={contentId}
                className="review-analytics-focus__group-content"
                aria-hidden={!isExpanded}
              >
                <div className="review-analytics-focus__items">
                  {group.items.map((item) => (
                    <ReviewAnalyticsFocusRow
                      key={item.id}
                      item={item}
                      labels={focus.fieldLabels}
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

type ReviewAnalyticsFocusRowProps = Readonly<{
  item: ReviewAnalyticsFocusItem;
  labels: ReviewAnalyticsFocusFieldLabels;
}>;

function ReviewAnalyticsFocusRow(props: ReviewAnalyticsFocusRowProps) {
  const detailRows = [
    {label: props.labels.nextAction, value: props.item.nextAction},
    {label: props.labels.owner, value: props.item.owner},
    {label: props.labels.decisionQuestion, value: props.item.decisionQuestion ?? ""},
    {label: props.labels.qaFocus, value: props.item.qaFocus},
    {label: props.labels.pmAnalystFocus, value: props.item.pmAnalystFocus},
    {label: props.labels.businessImpact, value: props.item.businessImpact},
    {label: props.labels.preventedFailure, value: props.item.preventedFailure},
  ].filter((row) => row.value.trim().length > 0);

  return (
    <article className="review-analytics-focus__item">
      <div className="review-analytics-focus__item-lead">
        <div className="review-analytics-focus__item-title-row">
          <Text
            as="h4"
            variant="subheader-1"
            className="review-analytics-focus__item-title"
          >
            {props.item.title}
          </Text>

          <span
            className={`review-analytics-focus__priority review-analytics-focus__priority--${props.item.priority}`}
          >
            <span className="review-analytics-focus__priority-dot" aria-hidden="true" />
            <span className="review-analytics-focus__priority-label">
              {props.item.priorityLabel}
            </span>
          </span>
        </div>

        <div className="review-analytics-focus__risk-zones">
          {props.item.riskZones.map((zone) => (
            <span className="review-analytics-focus__risk-zone" key={zone}>
              {zone}
            </span>
          ))}
        </div>

        {props.item.sourceIssueTitles.length > 0 ? (
          <div className="review-analytics-focus__source-issues">
            <span className="review-analytics-focus__source-issues-label">
              {props.labels.sourceIssues}
            </span>
            <span className="review-analytics-focus__source-issues-value">
              {props.item.sourceIssueTitles.join(" · ")}
            </span>
          </div>
        ) : null}
      </div>

      <div className="review-analytics-focus__item-body">
        <div className="review-analytics-focus__summary">
          <span className="review-analytics-focus__summary-label">
            {props.labels.summary}
          </span>
          <div className="review-analytics-focus__summary-text">
            <ReviewAnalyticsFocusRichText text={props.item.summary} />
          </div>
        </div>

        {props.item.unlocks.length > 0 ? (
          <div className="review-analytics-focus__unlocks">
            <span className="review-analytics-focus__unlocks-label">
              {props.labels.unlocks}
            </span>
            <div className="review-analytics-focus__unlock-list">
              {props.item.unlocks.map((unlock) => (
                <span className="review-analytics-focus__unlock" key={unlock}>
                  {unlock}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <dl className="review-analytics-focus__decision-map">
          {detailRows.map((row) => (
            <div className="review-analytics-focus__decision" key={row.label}>
              <dt className="review-analytics-focus__detail-label">
                {row.label}
              </dt>
              <dd className="review-analytics-focus__detail-value">
                <ReviewAnalyticsFocusRichText text={row.value} tone="secondary" />
              </dd>
            </div>
          ))}
        </dl>

        <ReviewAnalyticsFocusEvidenceList
          label={props.labels.evidence}
          evidence={props.item.evidence}
        />
      </div>
    </article>
  );
}
