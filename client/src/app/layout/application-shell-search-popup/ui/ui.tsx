import {Text, TextInput} from "@gravity-ui/uikit";
import {useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {z} from "zod";
import {requestJson} from "@/shared/api/http-client/http-client";

import {useApplicationI18n} from "@/shared/i18n";
import type {ApplicationShellSearchPopupProps} from "../types/types";
const projectsSchema = z.object({
  projects: z.array(z.object({id: z.string(), title: z.string(), issueKeys: z.array(z.string())})),
});

export function ApplicationShellSearchPopup({
  placeholder,
  title,
}: ApplicationShellSearchPopupProps) {
  const {language, t: {applicationShell: labels}} = useApplicationI18n();
  const [query, setQuery] = useState("");

  const catalog = useQuery({
    queryKey: ["workspace-projects"],
    queryFn: () => requestJson({path: "/api/workspace/projects", schema: projectsSchema}),
  });

  const items = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return [
      {id: "create", title: labels.newAnalysis, description: labels.createAnalysisPage, href: "/"},
      {id: "history", title: labels.analysisHistory, description: labels.analysisHistoryTooltip, href: "/history"},
      {id: "cases", title: labels.testCasesLibrary, description: labels.testCasesLibraryTooltip, href: "/test-cases"},
      {id: "docs", title: labels.documentation, description: labels.documentationTooltip, href: "/documentation"},
      {id: "knowledge", title: labels.knowledgeBase, description: labels.knowledgeBaseTooltip, href: "/knowledge-base"},
      ...(catalog.data?.projects ?? []).map((project) => ({
        id: `project:${project.id}`, title: project.title,
        description: [`project:${project.id}`, ...project.issueKeys].join(" · "),
        href: `/api/workspace/projects/${encodeURIComponent(project.id)}`,
      })),
    ]
      .filter((item) => {
        if (!normalizedQuery) {
          return true;
        }

        return `${item.title} ${item.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      });
  }, [query, labels, catalog.data]);

  return (
    <section className="sova-shell__search-popup" aria-label={title}>
      <TextInput
        autoFocus
        size="m"
        value={query}
        onUpdate={setQuery}
        placeholder={placeholder}
        hasClear
        controlProps={{"aria-label": placeholder}}
      />

      <div className="sova-shell__search-popup-list">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="sova-shell__search-popup-item"
          >
            <Text as="span" variant="body-2">
              {item.title}
            </Text>
            <Text as="span" variant="caption-2" color="secondary">
              {item.description}
            </Text>
          </a>
        ))}
      </div>

      {items.length === 0 ? (
        <Text
          as="p"
          variant="body-2"
          color="secondary"
          className="sova-shell__search-popup-empty"
        >
          {language === "en" ? "No matches" : "Ничего не найдено"}
        </Text>
      ) : null}
    </section>
  );
}
