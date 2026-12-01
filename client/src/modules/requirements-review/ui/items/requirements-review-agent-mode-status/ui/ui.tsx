import {Text} from "@gravity-ui/uikit";

import sovaLogo from "@/shared/assets/brand/logo/sova.png";

import type {RequirementsReviewAgentModeStatusProps} from "../types/types";

/**
 * Показывает агентский контур review одной строкой в стиле документов и связанных задач:
 * логотип Sova слева, справа название и тег режима (внутренний/внешний агент).
 * Компонент не принимает решений о выборе моделей: он отображает metadata, полученную от controller-слоя.
 */
export function RequirementsReviewAgentModeStatus(
  props: RequirementsReviewAgentModeStatusProps,
) {
  const isExternal = props.agentMode.executionMode === "external";
  const tagLabel = isExternal ? "Коммерческие модели" : "Модели с открытыми весами";

  return (
    <div className="requirements-review-scope-switcher__agent">
      <img
        alt=""
        aria-hidden="true"
        src={sovaLogo}
        className="requirements-review-scope-switcher__agent-logo"
      />

      <span className="requirements-review-scope-switcher__agent-copy">
        <Text
          as="span"
          variant="body-2"
          className="requirements-review-scope-switcher__agent-name"
        >
          Агент Sova
        </Text>

        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="requirements-review-scope-switcher__agent-tag"
        >
          {tagLabel}
        </Text>
      </span>
    </div>
  );
}
