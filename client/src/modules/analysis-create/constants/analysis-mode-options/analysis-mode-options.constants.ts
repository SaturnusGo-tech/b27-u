import type { AnalysisMode } from "@/shared/domain/analysis-mode/analysis-mode.types";

import type { AnalysisLanguage } from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";

export const DEFAULT_ANALYSIS_MODE: AnalysisMode =
  "requirements_review_and_test_cases";

export const DEFAULT_ANALYSIS_LANGUAGE: AnalysisLanguage = "ru";

export const ANALYSIS_MODE_OPTIONS: readonly Readonly<{
  value: AnalysisMode;
  label: string;
  description: string;
  helpAriaLabel: string;
  segmentRow: "top" | "bottom";
}>[] = [
  {
    value: "requirements_review",
    label: "Аудит требований",
    description:
      "Агент проверит требования на полноту, ясность и согласованность, выделит пробелы, риски, противоречия и вопросы для уточнения.",
    helpAriaLabel: "Описание режима «Аудит требований»",
    segmentRow: "top",
  },
  {
    value: "requirements_review_and_test_cases",
    label: "Аудит и тест-кейсы",
    description:
      "Агент проверит требования, выявит риски и подготовит тестовое покрытие с тест-кейсами.",
    helpAriaLabel: "Описание режима «Аудит и тест-кейсы»",
    segmentRow: "top",
  },
  {
    value: "test_cases_only",
    label: "Тест-кейсы",
    description:
      "Подготовка тестового покрытия и тест-кейсов по задачам и документации без отдельного аудита требований.",
    helpAriaLabel: "Описание режима «Тест-кейсы»",
    segmentRow: "bottom",
  },
] as const;

export const ANALYSIS_RESULT_SUMMARY_HELP_ITEMS: readonly Readonly<{
  title: string;
  description: string;
}>[] = [
  {
    title: "Аудит требований",
    description:
      "Разбор требований: полнота, ясность, противоречия, риски и открытые вопросы.",
  },
  {
    title: "Аудит и тест-кейсы",
    description:
      "Проверка требований и подготовка тестового покрытия с тест-кейсами.",
  },
  {
    title: "Тест-кейсы",
    description:
      "Формирование тестового покрытия без отдельного аудита требований.",
  },
] as const;

export const ANALYSIS_LANGUAGE_OPTIONS: readonly Readonly<{
  value: AnalysisLanguage;
  content: string;
}>[] = [
  { value: "ru", content: "Русский" },
  { value: "en", content: "English" },
] as const;
