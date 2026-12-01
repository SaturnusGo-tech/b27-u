import type {ResolvedApplicationTheme} from "@/shared/theme/application-theme";
import type {ReviewDashboardChartColors} from "../types/types";

export const REVIEW_DASHBOARD_CHARTS_COPY = {
  title: "Аналитика review",
  description:
    "Два рабочих разреза: распределение приоритетов по зонам ответственности и нагрузка по отдельным секциям разбора.",

  severityMatrixTitle: "Приоритеты по зонам",
  severityMatrixDescription:
    "Сопоставление низких, средних, высоких и критичных замечаний внутри каждой зоны ответственности.",

  sectionLoadTitle: "Нагрузка по секциям",
  sectionLoadDescription:
    "Распределение всех находок по секциям review. Каждый сектор открывает подробный состав выбранной секции.",
  sectionLoadHint:
    "Нажмите на сектор диаграммы, чтобы открыть полный список замечаний этой секции.",

  lowSeriesLabel: "Низкие",
  mediumSeriesLabel: "Средние",
  highSeriesLabel: "Высокие",
  criticalSeriesLabel: "Критичные",

  zonePriorityShareLabel: "Высокие + критичные",
  zoneRemainingShareLabel: "Остальные",
} as const;

export const REVIEW_DASHBOARD_CHART_COLORS_BY_THEME = {
  light: {
    low: "rgb(84, 194, 132)",
    medium: "rgb(48, 108, 227)",
    high: "rgb(255, 190, 66)",
    critical: "rgb(229, 76, 101)",
    sectionLoad: [
      "rgb(48, 108, 227)",
      "rgb(84, 194, 132)",
      "rgb(255, 190, 66)",
      "rgb(229, 76, 101)",
      "rgb(120, 196, 236)",
      "rgb(186, 116, 179)",
      "rgb(255, 126, 0)",
    ],
    zonePriorityShare: [
      "rgb(229, 76, 101)",
      "rgb(214, 223, 235)",
    ],
  },
  dark: {
    low: "rgb(103, 215, 151)",
    medium: "rgb(108, 154, 255)",
    high: "rgb(255, 201, 92)",
    critical: "rgb(241, 101, 122)",
    sectionLoad: [
      "rgb(108, 154, 255)",
      "rgb(103, 215, 151)",
      "rgb(255, 201, 92)",
      "rgb(241, 101, 122)",
      "rgb(135, 208, 245)",
      "rgb(212, 151, 205)",
      "rgb(255, 164, 64)",
    ],
    zonePriorityShare: [
      "rgb(241, 101, 122)",
      "rgb(90, 103, 122)",
    ],
  },
} as const satisfies Record<ResolvedApplicationTheme, ReviewDashboardChartColors>;
