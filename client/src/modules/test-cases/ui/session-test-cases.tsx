import {SessionExports} from "@/modules/analysis-result/ui/session-exports";
import {useInfiniteQuery, useQuery} from "@tanstack/react-query";
import {Button, Loader, Text} from "@gravity-ui/uikit";
import {Link, useParams} from "wouter";

import {getAnalysisHistoryPage} from "@/modules/analysis-history/repository";
import "./session-test-cases.css";
import {getEditableTestCases} from "@/modules/test-cases/repository";
import {useApplicationI18n} from "@/shared/i18n";
import {getTmsDestinationUrl} from "@/shared/config/tms-test-cases-url/tms-test-cases-url";

export function SessionTestCases() {
  const {sessionId = ""} = useParams<{sessionId: string}>();
  const {language, t} = useApplicationI18n();
  const cases = useQuery({
    queryKey: ["editable-test-cases", sessionId],
    queryFn: () => getEditableTestCases(sessionId),
  });
  return (
    <section className="session-test-cases">
      <Text as="h1" variant="header-2">{t.applicationShell.testCasesPage}</Text>
      <SessionExports sessionId={sessionId} />
      {cases.isLoading && <Loader size="m" />}
      {cases.isError && <p role="alert">{cases.error.message}</p>}
      {cases.data?.cases.length === 0 && <p>{language === "en" ? "No test cases in this analysis." : "В этом анализе нет тест-кейсов."}</p>}
      {cases.data?.cases.map((item) => (
        <details key={item.id}>
          <summary>{item.id} · {item.title}</summary>
          <p>{item.objective}</p>
          {!!item.preconditions.length && <ul>{item.preconditions.map((line, i) => <li key={i}>{line}</li>)}</ul>}
          <ol>{item.steps.map((step, i) => <li key={i}><strong>{step.action}</strong><p>{step.expectedResult}</p></li>)}</ol>
        </details>
      ))}
      <p><Link href="/history">{t.applicationShell.analysisHistory}</Link></p>
    </section>
  );
}

export function TestCasesLibrary() {
  const {language, t} = useApplicationI18n();
  const history = useInfiniteQuery({
    queryKey: ["analysis-history"],
    initialPageParam: null as string | null,
    queryFn: ({pageParam}) => getAnalysisHistoryPage({cursor: pageParam}),
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });
  const entries = history.data?.pages.flatMap((page) => page.items.filter((item) => item.hasTestCases)) ?? [];
  return (
    <section className="session-test-cases">
      <Text as="h1" variant="header-2">{t.applicationShell.testCasesLibrary}</Text>
      {history.isLoading && <Loader size="m" />}
      {history.isError && <p role="alert">{history.error.message}</p>}
      {history.isSuccess && !entries.length && <p>{language === "en" ? "No test cases on these history pages." : "На этих страницах истории нет тест-кейсов."}</p>}
      <ul>{entries.map((item) => <li key={item.sessionId}>
        <a href={getTmsDestinationUrl(item.sessionId, item.tmsTestPlanUrl)}>{item.displayName}</a>
      </li>)}</ul>
      {history.hasNextPage && <Button loading={history.isFetchingNextPage} onClick={() => void history.fetchNextPage()}>
        {language === "en" ? "Load more" : "Загрузить ещё"}
      </Button>}
    </section>
  );
}
