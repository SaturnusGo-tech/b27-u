import type {ProgressEvent} from "@/modules/analysis-session/domain/progress-event/progress-event.types";

/**
 * Добавляет новое progress-событие в клиентскую ленту без дублей и с сохранением стабильного порядка.
 * Держит предметную подготовку данных вне UI и repository, сохраняя границы модуля явными.
 */
export function mergeProgressEvent(
  current: readonly ProgressEvent[],
  incoming: ProgressEvent,
): ProgressEvent[] {
  if (current.some((event) => event.sequence === incoming.sequence)) {
    return [...current];
  }

  return [...current, incoming].sort(
    (left, right) => left.sequence - right.sequence,
  );
}
