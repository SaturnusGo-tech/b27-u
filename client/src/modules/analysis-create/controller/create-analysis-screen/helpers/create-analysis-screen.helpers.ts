/**
 * Формирует имя toast-сообщения для успешно созданного анализа.
 */
export function createAnalysisCreatedToastName(sessionId: string): string {
  return `analysis-created-${sessionId}`;
}

/**
 * Формирует имя toast-сообщения для добавления источников в контекст анализа.
 */
export function createTrackerReferencesAddedToastName(count: number): string {
  return `analysis-references-added-${count}`;
}

/**
 * Формирует текст toast-сообщения для добавления источников в контекст анализа.
 */
export function createTrackerReferencesAddedContent(count: number): string {
  const sourceCountLabel = resolveSourceCountLabel(count);

  if (sourceCountLabel === "источник") {
    return `Добавлен ${count} источник.`;
  }

  if (sourceCountLabel === "источника") {
    return `Добавлены ${count} источника.`;
  }

  return `Добавлено ${count} источников.`;
}

/**
 * Формирует route созданной сессии анализа.
 */
export function createAnalysisSessionRoute(sessionId: string): string {
  return `/?sessionId=${encodeURIComponent(sessionId)}`;
}

function resolveSourceCountLabel(count: number): string {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return "источников";
  }

  if (lastDigit === 1) {
    return "источник";
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return "источника";
  }

  return "источников";
}
