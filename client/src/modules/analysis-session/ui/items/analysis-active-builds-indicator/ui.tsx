import {Clock, GearPlay, PlayFill} from "@gravity-ui/icons";
import {Button, Icon, Label, Popup, Text} from "@gravity-ui/uikit";
import {useQuery} from "@tanstack/react-query";
import {useMemo, useState} from "react";
import {useLocation} from "wouter";

import type {AnalysisActiveJob} from "@/modules/analysis-session/domain/active-analysis-jobs/active-analysis-jobs.types";
import {getActiveAnalysisJobs} from "@/modules/analysis-session/repository/active-analysis-jobs/active-analysis-jobs.repository";
import "@/modules/analysis-session/styles/analysis-active-builds-indicator/analysis-active-builds-indicator.css";

const ACTIVE_ANALYSIS_JOBS_QUERY_KEY = ["analysis-active-jobs"] as const;

export function AnalysisActiveBuildsIndicator() {
  const [, navigate] = useLocation();
  const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(
    null,
  );
  const query = useQuery({
    queryKey: ACTIVE_ANALYSIS_JOBS_QUERY_KEY,
    queryFn: getActiveAnalysisJobs,
    refetchInterval: 2_500,
  });

  const jobs = query.data;
  const running = jobs?.running ?? [];
  const queued = jobs?.queued ?? [];
  const total = running.length + queued.length;
  const isOpen = anchorElement !== null;

  const title = useMemo(() => {
    if (total === 0) return "Нет активных анализов";
    return `Активные анализы: ${total}`;
  }, [total]);

  if (total <= 1 && !isOpen) {
    return null;
  }

  const openSession = (sessionId: string): void => {
    setAnchorElement(null);
    navigate(`/?sessionId=${encodeURIComponent(sessionId)}`);
  };

  return (
    <div className="analysis-active-builds">
      <Button
        view="flat"
        size="m"
        title={title}
        aria-label={title}
        className="analysis-active-builds__trigger"
        onClick={(event) => {
          setAnchorElement((current) =>
            current ? null : event.currentTarget,
          );
        }}
      >
        <Icon data={GearPlay} size={18} />
        <span className="analysis-active-builds__counter">{total}</span>
      </Button>

      <Popup
        open={isOpen}
        anchorElement={anchorElement}
        placement={["bottom-end", "bottom-start"]}
        strategy="fixed"
        hasArrow
        className="analysis-active-builds__popup"
        onOpenChange={(open) => {
          if (!open) setAnchorElement(null);
        }}
      >
        <div className="analysis-active-builds__panel">
          <div className="analysis-active-builds__header">
            <Text as="strong" variant="subheader-1">
              Запуски Sova
            </Text>
            {query.isFetching ? (
              <span className="analysis-active-builds__pulse" aria-hidden="true" />
            ) : null}
          </div>

          {total === 0 ? (
            <Text variant="body-1" color="secondary">
              Сейчас нет активных анализов.
            </Text>
          ) : (
            <div className="analysis-active-builds__sections">
              <ActiveBuildsSection
                title="В работе"
                jobs={running}
                icon={PlayFill}
                onOpenSession={openSession}
              />
              <ActiveBuildsSection
                title="В очереди"
                jobs={queued}
                icon={Clock}
                onOpenSession={openSession}
              />
            </div>
          )}
        </div>
      </Popup>
    </div>
  );
}

function ActiveBuildsSection(props: Readonly<{
  title: string;
  jobs: readonly AnalysisActiveJob[];
  icon: typeof PlayFill;
  onOpenSession: (sessionId: string) => void;
}>) {
  if (props.jobs.length === 0) return null;

  return (
    <section className="analysis-active-builds__section">
      <Text as="h3" variant="body-2" color="secondary">
        {props.title}
      </Text>
      <div className="analysis-active-builds__list">
        {props.jobs.map((job) => (
          <button
            key={job.jobId}
            type="button"
            className="analysis-active-builds__item"
            onClick={() => props.onOpenSession(job.sessionId)}
          >
            <span className="analysis-active-builds__item-icon">
              <Icon data={props.icon} size={14} />
            </span>
            <span className="analysis-active-builds__item-main">
              <span className="analysis-active-builds__item-title">
                {job.taskTitle}
              </span>
              <span className="analysis-active-builds__item-meta">
                {resolveModeLabel(job.mode)} · попытка {job.attempts}/
                {job.maxAttempts}
              </span>
            </span>
            <Label
              size="s"
              theme={job.jobStatus === "running" ? "info" : "unknown"}
            >
              {job.jobStatus === "running" ? "идёт" : "очередь"}
            </Label>
          </button>
        ))}
      </div>
    </section>
  );
}

function resolveModeLabel(mode: AnalysisActiveJob["mode"]): string {
  switch (mode) {
    case "requirements_review":
      return "Ревью требований";
    case "requirements_review_and_test_cases":
      return "Ревью + тесты";
    case "test_cases_only":
      return "Тест-кейсы";
  }
}
