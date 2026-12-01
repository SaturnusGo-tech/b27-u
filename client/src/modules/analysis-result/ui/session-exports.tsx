import {Button, DropdownMenu} from "@gravity-ui/uikit";
import {useQuery} from "@tanstack/react-query";
import {z} from "zod";

import {requestJson} from "@/shared/api/http-client/http-client";
import {useApplicationI18n} from "@/shared/i18n";

const exportListSchema = z.object({
  exports: z.array(z.object({
    id: z.string(),
    title: z.string(),
    kind: z.enum(["issue", "test_cases", "document"]),
    url: z.string().regex(/^\/api\/workspace\/(?:issues|exports)\/[a-z0-9_-]+$/i),
  })),
});

export function SessionExports({sessionId}: {sessionId: string}) {
  const {language} = useApplicationI18n();
  const listing = useQuery({
    queryKey: ["workspace-exports", sessionId],
    queryFn: () => requestJson({
      path: `/api/workspace/sessions/${encodeURIComponent(sessionId)}/exports`,
      schema: exportListSchema,
    }),
  });
  if (!listing.data?.exports.length) return null;

  const labels = language === "en"
    ? {issue: "Issue report", test_cases: "Test cases (JSON)", document: "Document (Markdown)"}
    : {issue: "Отчёт по задаче", test_cases: "Тест-кейсы (JSON)", document: "Документ (Markdown)"};

  return (
    <DropdownMenu
      renderSwitcher={(props) => (
        <Button {...props} view="normal">
          {language === "en" ? "Workspace exports" : "Экспорт рабочего пространства"}
        </Button>
      )}
      items={listing.data.exports.map((item) => ({
        text: `${labels[item.kind]} · ${item.title}`,
        href: item.url,
        target: "_blank",
      }))}
    />
  );
}
