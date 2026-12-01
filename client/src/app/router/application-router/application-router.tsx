import {Suspense, useEffect} from "react";
import {Route, Switch, useLocation} from "wouter";

import {ApplicationShell, NotFoundScreen} from "@/app/layout";
import {APPLICATION_ROUTER_PATHS} from "@/app/router/application-router-config";
import {ApplicationRouteLoader} from "@/app/router/application-router-route-loader";
import {
  AnalysisHistoryScreen,
  CreateAnalysisScreen,
  DocumentationLibraryScreen,
  KnowledgeBaseScreen,
  RequirementsReviewScreen,
} from "@/app/router/application-router-screen-loaders";
import {SessionTestCases, TestCasesLibrary} from "@/modules/test-cases/ui/session-test-cases";

/**
 * Рендерит UI-блок `Application Router` в составе клиентского роутинга приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationRouter() {
  return (
    <Suspense fallback={<ApplicationRouteLoader />}>
      <ApplicationShell>
        <Switch>
          <Route
            path={APPLICATION_ROUTER_PATHS.createAnalysis}
            component={CreateAnalysisScreen}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.analysisHistory}
            component={AnalysisHistoryScreen}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.documentationLibrary}
            component={DocumentationLibraryScreen}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.testCasesLibrary}
            component={TestCasesLibrary}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.knowledgeBase}
            component={KnowledgeBaseScreen}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.requirementsReview}
            component={RequirementsReviewScreen}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.testCases}
            component={SessionTestCases}
          />
          <Route
            path={APPLICATION_ROUTER_PATHS.analysisSession}
            component={AnalysisSessionWorkflowRedirect}
          />
          <Route component={NotFoundScreen} />
        </Switch>
      </ApplicationShell>
    </Suspense>
  );
}

function AnalysisSessionWorkflowRedirect() {
  const [location, navigate] = useLocation();

  useEffect(() => {
    const sessionId = location.match(/^\/analysis\/([^/]+)$/)?.[1];

    navigate(sessionId ? `/?sessionId=${encodeURIComponent(sessionId)}` : "/");
  }, [location, navigate]);

  return <ApplicationRouteLoader />;
}
