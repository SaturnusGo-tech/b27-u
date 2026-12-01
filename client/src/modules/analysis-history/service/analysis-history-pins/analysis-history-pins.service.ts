import type {AnalysisHistoryItem} from "@/modules/analysis-history/domain";

const PINNED_HISTORY_STORAGE_KEY = "sova:analysis-history-pinned-sessions";

export function readPinnedAnalysisSessionIds(): readonly string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(PINNED_HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function isAnalysisSessionPinned(sessionId: string): boolean {
  return readPinnedAnalysisSessionIds().includes(sessionId);
}

export function togglePinnedAnalysisSession(sessionId: string): boolean {
  const current = readPinnedAnalysisSessionIds();
  const next = current.includes(sessionId)
    ? current.filter((item) => item !== sessionId)
    : [sessionId, ...current.filter((item) => item !== sessionId)];

  writePinnedAnalysisSessionIds(next);
  return next.includes(sessionId);
}

export function sortPinnedAnalysisHistoryItems(
  items: readonly AnalysisHistoryItem[],
): readonly AnalysisHistoryItem[] {
  const pinned = readPinnedAnalysisSessionIds();
  if (pinned.length === 0) {
    return items;
  }

  const rank = new Map(pinned.map((sessionId, index) => [sessionId, index]));

  return items
    .map((item, index) => ({item, index}))
    .sort((left, right) => {
      const leftRank = rank.get(left.item.sessionId);
      const rightRank = rank.get(right.item.sessionId);
      const leftPinned = leftRank !== undefined;
      const rightPinned = rightRank !== undefined;

      if (leftPinned && rightPinned) {
        return Number(leftRank) - Number(rightRank);
      }

      if (leftPinned) return -1;
      if (rightPinned) return 1;
      return left.index - right.index;
    })
    .map(({item}) => item);
}

function writePinnedAnalysisSessionIds(sessionIds: readonly string[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    PINNED_HISTORY_STORAGE_KEY,
    JSON.stringify([...new Set(sessionIds)]),
  );
}
