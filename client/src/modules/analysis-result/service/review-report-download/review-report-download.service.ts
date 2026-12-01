import {buildApiUrl} from "@/shared/config/api-base-url/api-base-url";

/**
 * Скачивает PDF-отчёт через fetch, чтобы сохранить текущий контур авторизации клиента.
 */
export async function downloadAnalysisReviewReport(
  sessionId: string,
): Promise<void> {
  const response = await fetch(
    buildApiUrl(`/api/analysis/sessions/${encodeURIComponent(sessionId)}/review-report.pdf`),
    {
      headers: {
        Accept: "application/pdf",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Не удалось скачать PDF review: HTTP ${response.status}`);
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = `sova-review-${sessionId}.pdf`;
  anchor.rel = "noopener noreferrer";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 0);
}
