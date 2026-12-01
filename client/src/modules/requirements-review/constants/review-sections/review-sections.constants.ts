   import type {ReviewFindingSectionDefinition} from "@/modules/requirements-review/domain/review-dashboard/review-dashboard.types";

   export const REVIEW_FINDING_SECTIONS: readonly ReviewFindingSectionDefinition[] =
     [
       {
         key: "risks",
         title: "Риски",
         emptyMessage: "Явных рисков не выявлено.",
       },
       {
         key: "ambiguities",
         title: "Неоднозначности",
         emptyMessage: "Неоднозначные требования не найдены.",
       },
       {
         key: "contradictions",
         title: "Противоречия",
         emptyMessage: "Противоречия не обнаружены.",
       },
       {
         key: "gaps",
         title: "Пробелы",
         emptyMessage: "Критичных пробелов не обнаружено.",
       },
       {
         key: "dependencies",
         title: "Зависимости",
         emptyMessage: "Отдельные зависимости не зафиксированы.",
       },
       {
         key: "nonTestableAreas",
         title: "Непроверяемые зоны",
         emptyMessage: "Непроверяемые зоны не выделены.",
       },
       {
         key: "criticalChecks",
         title: "Критичные проверки",
         emptyMessage: "Дополнительные критичные проверки не выделены.",
       },
     ];