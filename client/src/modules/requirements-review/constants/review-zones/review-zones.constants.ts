import type {ReviewResponsibilityZoneDefinition} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

export const REVIEW_RESPONSIBILITY_ZONES: readonly ReviewResponsibilityZoneDefinition[] = [
  {
    key: "specification",
    eyebrow: "Зона 01",
    chartLabel: "Постановка",
    title: "Постановка и логика требований",
    description:
      "Однозначность формулировок, внутренняя непротиворечивость и полнота бизнес-условий.",
    sectionKeys: ["ambiguities", "contradictions", "gaps"],
  },
  {
    key: "delivery",
    eyebrow: "Зона 02",
    chartLabel: "Реализация",
    title: "Риски реализации и внешние зависимости",
    description:
      "То, что может сорвать разработку, интеграцию, сроки или корректность результата на стороне системы.",
    sectionKeys: ["risks", "dependencies"],
  },
  {
    key: "testability",
    eyebrow: "Зона 03",
    chartLabel: "Тестируемость",
    title: "Готовность к проверке и зона критичного контроля",
    description:
      "Проверяемость требований, тестовые ограничения и области, где нужен особенно жёсткий контроль качества.",
    sectionKeys: ["nonTestableAreas", "criticalChecks"],
  },
];
