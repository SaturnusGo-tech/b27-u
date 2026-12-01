import tmsLogo from "@/shared/assets/icons/test-cases.svg";
import trackerLogo from "@/shared/assets/icons/issue.svg";
import wikiLogo from "@/shared/assets/icons/document.svg";

export type TraceResourceKind = "tms" | "tracker" | "wiki" | "web";

export type TraceResourceBrand = Readonly<{
  kind: TraceResourceKind;
  /** Путь к фавиконке ресурса; null для произвольного веб-ресурса. */
  iconSrc: string | null;
  /** Человекочитаемая подпись ресурса. */
  label: string;
  /** Хост из URL для подписи произвольного веб-ресурса; null если URL пуст/невалиден. */
  host: string | null;
}>;

const RESOURCE_BY_KIND: Record<
  Exclude<TraceResourceKind, "web">,
  Readonly<{iconSrc: string; label: string; hostMarkers: readonly string[]}>
> = {
  tms: {iconSrc: tmsLogo, label: "TMS", hostMarkers: ["tms"]},
  tracker: {iconSrc: trackerLogo, label: "Трекер", hostMarkers: ["tracker"]},
  wiki: {iconSrc: wikiLogo, label: "Wiki", hostMarkers: ["wiki"]},
};

/**
 * Определяет `Trace Resource Brand` по текущему URL агента: тип ресурса
 * (tms/tracker/wiki/web), его фавиконку из `shared/assets` и подпись.
 *
 * Держит предметную подготовку данных вне UI: компонент получает готовый бренд
 * и не знает ни про домены ресурсов, ни про пути к ассетам.
 */
export function resolveTraceResourceBrand(
  currentUrl: string | null,
): TraceResourceBrand {
  const host = extractHost(currentUrl);

  if (host) {
    const lowerHost = host.toLowerCase();
    for (const kind of ["tms", "tracker", "wiki"] as const) {
      const resource = RESOURCE_BY_KIND[kind];
      if (resource.hostMarkers.some((marker) => lowerHost.includes(marker))) {
        return {kind, iconSrc: resource.iconSrc, label: resource.label, host};
      }
    }
  }

  return {kind: "web", iconSrc: null, label: host ?? "Веб-ресурс", host};
}

function extractHost(currentUrl: string | null): string | null {
  if (!currentUrl) return null;

  try {
    return new URL(currentUrl).hostname || null;
  } catch {
    return null;
  }
}
