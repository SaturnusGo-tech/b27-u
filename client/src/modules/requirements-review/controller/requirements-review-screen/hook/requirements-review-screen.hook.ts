   import {useEffect, useState} from "react";
   import {useToaster} from "@gravity-ui/uikit";
   import {useMutation, useQuery} from "@tanstack/react-query";
   import {useParams} from "wouter";
   
	   import {getAnalysisResult as fetchAnalysisResult} from "@/modules/analysis-result/repository/analysis-result/analysis-result.repository";
import {downloadAnalysisReviewReport} from "@/modules/analysis-result/service/review-report-download/review-report-download.service";
   import {getAnalysisSession} from "@/modules/analysis-session/repository/analysis-session-status/analysis-session-status.repository";
import {findAnalysisTemplateByCode} from "@/modules/analysis-create/service/analysis-template-selection/analysis-template-selection.service";
import {getAnalysisTemplates} from "@/modules/analysis-create/service/analysis-templates/analysis-templates.service";
import {
  isAnalysisSessionPinned,
  togglePinnedAnalysisSession,
} from "@/modules/analysis-history/service";
import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
   import {
     countVisibleZoneFindings,
     resolveSeverityFilter,
     resolveVisibleSectionFindings,
     resolveVisibleZoneSections,
     resolveZoneFindingTypeFilter,
     resolveZoneFindingTypeFilterOptions,
   } from "@/modules/requirements-review/service/review-drawer-state/review-drawer-state.service";
import {buildRequirementsReviewDashboard} from "@/modules/requirements-review/service/review-dashboard/review-dashboard.service";
import {buildRequirementsReviewScopeContext} from "@/modules/requirements-review/service/review-scope-context";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";
import {buildAnalysisAgentModeMetadata} from "@/shared/service/agent-mode/agent-mode.service";
import {getResultCasesUrl} from "@/shared/config/tms-test-cases-url/tms-test-cases-url";
import {
  getReviewFeedback,
  upsertReviewItemFeedback,
} from "@/modules/requirements-review-feedback/repository/review-feedback/review-feedback.repository";
import type {
  ReviewItemFeedback,
  UpsertReviewItemFeedbackRequest,
} from "@/modules/requirements-review-feedback/domain/review-feedback/review-feedback.types";
   
   import type {
     RequirementsReviewDrawerDetail,
     RequirementsReviewSectionSeverityFilter,
     RequirementsReviewZoneFindingTypeFilter,
     UseRequirementsReviewScreenControllerResult,
   } from "../types/requirements-review-screen.types";
   
   /**
    * Собирает состояние, запросы и обработчики для экрана review требований.
    * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
   */
   export function useRequirementsReviewScreenController(): UseRequirementsReviewScreenControllerResult {
     const {sessionId = ""} = useParams<{sessionId: string}>();
     const toaster = useToaster();
   
  const [activeScopeId, setActiveScopeId] = useState<string | null>(null);
  const [isTopIssuesActive, setIsTopIssuesActive] = useState(false);
  const [, setPinnedRevision] = useState(0);
  const [feedbackOverrides, setFeedbackOverrides] = useState<
    Record<string, ReviewItemFeedback>
  >({});
  const [feedbackErrors, setFeedbackErrors] = useState<Record<string, string>>(
    {},
  );
     const [drawerDetail, setDrawerDetail] =
       useState<RequirementsReviewDrawerDetail | null>(null);
     const [sectionSeverityFilter, setSectionSeverityFilter] =
       useState<RequirementsReviewSectionSeverityFilter>("all");
     const [zoneFindingTypeFilter, setZoneFindingTypeFilter] =
       useState<RequirementsReviewZoneFindingTypeFilter>("all");
     const [zoneSeverityFilter, setZoneSeverityFilter] =
       useState<RequirementsReviewSectionSeverityFilter>("all");
   
     const resetDrawerState = (): void => {
       setDrawerDetail(null);
       setSectionSeverityFilter("all");
       setZoneFindingTypeFilter("all");
       setZoneSeverityFilter("all");
     };
   
     const openDrawer = (detail: RequirementsReviewDrawerDetail): void => {
       setDrawerDetail(detail);
       setSectionSeverityFilter("all");
       setZoneFindingTypeFilter("all");
       setZoneSeverityFilter("all");
     };
   
     useEffect(() => {
       setActiveScopeId(null);
       setIsTopIssuesActive(false);
       setFeedbackOverrides({});
       setFeedbackErrors({});
       resetDrawerState();
     }, [sessionId]);
   
     const resultQuery = useQuery({
       queryKey: ["analysis-result", sessionId],
       queryFn: () => fetchAnalysisResult(sessionId),
       enabled: Boolean(sessionId),
     });
   
     const sessionQuery = useQuery({
       queryKey: ["analysis-session", sessionId],
       queryFn: () => getAnalysisSession(sessionId),
       enabled: Boolean(sessionId),
     });
   
     const templatesQuery = useQuery({
       queryKey: ["analysis-templates"],
       queryFn: getAnalysisTemplates,
     });

     const feedbackQuery = useQuery({
       queryKey: ["analysis-review-feedback", sessionId],
       queryFn: () => getReviewFeedback(sessionId),
       enabled: Boolean(sessionId),
     });

     const feedbackMutation = useMutation({
       mutationFn: upsertReviewItemFeedback,
       onSuccess: (feedback) => {
         setFeedbackOverrides((current) => ({
           ...current,
           [feedback.itemId]: feedback,
         }));
         setFeedbackErrors((current) => {
           const next = {...current};
           delete next[feedback.itemId];
           return next;
         });
       },
       onError: (error, input) => {
         setFeedbackErrors((current) => ({
           ...current,
           [input.itemId]: resolveErrorMessage(
             error,
             "Не удалось сохранить оценку",
           ),
         }));
       },
     });
   
     const onRetry = (): void => {
       void resultQuery.refetch();
       void sessionQuery.refetch();
       void templatesQuery.refetch();
       void feedbackQuery.refetch();
     };
   
     if (resultQuery.isLoading || sessionQuery.isLoading) {
       return {
         isLoading: true,
         errorMessage: null,
         contentProps: null,
         onRetry,
       };
     }
   
     if (
       resultQuery.isError ||
       !resultQuery.data ||
       sessionQuery.isError ||
       !sessionQuery.data
     ) {
       return {
         isLoading: false,
         errorMessage: resolveErrorMessage(
           resultQuery.error ?? sessionQuery.error,
           REQUIREMENTS_REVIEW_SCREEN_COPY.loadErrorFallback,
         ),
         contentProps: null,
         onRetry,
       };
     }
   
     const reviewScopes = resultQuery.data.scopes.filter((scope) =>
       Boolean(scope.requirementsReview),
     );
   
     if (reviewScopes.length === 0) {
       return {
         isLoading: false,
         errorMessage: REQUIREMENTS_REVIEW_SCREEN_COPY.missingReviewMessage,
         contentProps: null,
         onRetry,
       };
     }
   
     const activeScope =
       reviewScopes.find((scope) => scope.scopeId === activeScopeId) ??
       reviewScopes[0];
   
     if (!activeScope.requirementsReview) {
       return {
         isLoading: false,
         errorMessage: REQUIREMENTS_REVIEW_SCREEN_COPY.missingReviewMessage,
         contentProps: null,
         onRetry,
       };
     }
   
     const selectedTemplate = findAnalysisTemplateByCode(
       templatesQuery.data ?? [],
       sessionQuery.data.request.template.code,
     );
  const wikiDocumentationUrl =
    activeScope.documentation?.wikiPublication.url ??
    resultQuery.data.documentation?.wikiPublication.url ??
    null;
   
  const scopeContext = buildRequirementsReviewScopeContext({
       sourceContext: sessionQuery.data.sourceContext,
       activeScopeId: activeScope.scopeId,
       trackerKey: activeScope.trackerKey,
     });
   
  const dashboard = buildRequirementsReviewDashboard({
       mode: resultQuery.data.mode,
       generatedAt: activeScope.generatedAt,
       sourceIndex: activeScope.sourceIndex,
       sourceReferences: scopeContext.sourceReferences,
       review: activeScope.requirementsReview,
     });

  const topIssuesDashboard = activeScope.topIssuesRequirementsReview
    ? buildRequirementsReviewDashboard({
        mode: resultQuery.data.mode,
        generatedAt: activeScope.generatedAt,
        sourceIndex: activeScope.sourceIndex,
        sourceReferences: scopeContext.sourceReferences,
        review: activeScope.topIssuesRequirementsReview,
      })
    : null;

  const generatedDocument = activeScope.documentation
    ? {
        title: activeScope.documentation.draft.title,
        bodyMarkdown: activeScope.documentation.draft.body,
        generatedAt: activeScope.documentation.draft.generatedAt,
        wikiUrl: activeScope.documentation.wikiPublication.url,
      }
    : null;

  const hasTopIssues = topIssuesDashboard !== null;
  const isTopIssuesModeActive = isTopIssuesActive && hasTopIssues;
  const toggleTopIssues = (): void => {
    if (!hasTopIssues) return;
    resetDrawerState();
    setIsTopIssuesActive((current) => !current);
  };

  const feedbackByItemId = new Map<string, ReviewItemFeedback>();
  for (const feedback of feedbackQuery.data?.items ?? []) {
    feedbackByItemId.set(feedback.itemId, feedback);
  }
  for (const feedback of Object.values(feedbackOverrides)) {
    feedbackByItemId.set(feedback.itemId, feedback);
  }

  const feedbackErrorByItemId = new Map<string, string>(
    Object.entries(feedbackErrors),
  );

  const submitReviewItemFeedback = (
    input: UpsertReviewItemFeedbackRequest,
  ): void => {
    const timestamp = new Date().toISOString();
    const previous = feedbackByItemId.get(input.itemId);
    const optimisticFeedback: ReviewItemFeedback = {
      sessionId: input.sessionId,
      scopeId: input.scopeId,
      itemId: input.itemId,
      itemKind: input.itemKind,
      sectionKey: input.sectionKey,
      vote: input.vote,
      reasonCodes: input.vote === "negative" ? input.reasonCodes : [],
      comment: input.vote === "negative" ? input.comment : "",
      itemTitle: input.itemTitle,
      itemExcerpt: input.itemExcerpt,
      createdAt: previous?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };

    setFeedbackOverrides((current) => ({
      ...current,
      [input.itemId]: optimisticFeedback,
    }));
    setFeedbackErrors((current) => {
      const next = {...current};
      delete next[input.itemId];
      return next;
    });
    feedbackMutation.mutate(input);
  };

  const downloadReviewReport = (): void => {
    if (!sessionId) return;

    void downloadAnalysisReviewReport(sessionId).catch((error: unknown) => {
      toaster.add({
        name: `requirements-review-report-download-error-${sessionId}`,
        title: "PDF не скачался",
        content: resolveErrorMessage(error, "Попробуйте повторить скачивание."),
        theme: "danger",
      });
    });
  };
   
     const visibleSectionFindings = resolveVisibleSectionFindings(
       drawerDetail,
       sectionSeverityFilter,
     );
   
	   const visibleZoneSections = resolveVisibleZoneSections(
	     drawerDetail,
	     zoneFindingTypeFilter,
	     zoneSeverityFilter,
	   );
  const tmsTestPlanUrl = getResultCasesUrl(sessionId, resultQuery.data);
   
  return {
       isLoading: false,
       errorMessage: null,
       contentProps: {
        sessionId,
        activeScopeId: activeScope.scopeId,
        isPinned: isAnalysisSessionPinned(sessionId),
        scopeSwitcherProps: {
          activeScopeId: activeScope.scopeId,
           options: reviewScopes.map((scope) => ({
             scopeId: scope.scopeId,
             trackerKey: scope.trackerKey,
             trackerTitle: scope.trackerTitle,
             documentationCount: scope.documentationCount,
          })),
          context: scopeContext,
          generatedDocument,
          agentMode: buildAnalysisAgentModeMetadata(
            sessionQuery.data.mode,
            sessionQuery.data.request.modelSelection,
          ),
          reviewModeLabel: dashboard.modeLabel,
           selectedTemplateTitle:
             selectedTemplate?.title ?? sessionQuery.data.request.template.code,
           onScopeChange: (scopeId) => {
             setActiveScopeId(scopeId);
             setIsTopIssuesActive(false);
             resetDrawerState();
           },
         },
         dashboard,
         topIssuesDashboard,
         hasTopIssues,
         isTopIssuesActive: isTopIssuesModeActive,
         onToggleTopIssues: toggleTopIssues,
         canOpenCases: Boolean(resultQuery.data.testCases),
         wikiDocumentationUrl,
         trackerKey: activeScope.trackerKey,
         drawerDetail,
         sectionSeverityFilter,
         visibleSectionFindings,
         zoneFindingTypeFilter,
         zoneFindingTypeFilterOptions: [
           {
             value: "all",
             content:
               REQUIREMENTS_REVIEW_SCREEN_COPY.zoneDrawerAllFindingTypesLabel,
           },
           ...resolveZoneFindingTypeFilterOptions(drawerDetail),
         ],
         zoneSeverityFilter,
         visibleZoneSections,
         visibleZoneFindingsCount: countVisibleZoneFindings(visibleZoneSections),
        feedbackByItemId,
        feedbackErrorByItemId,
        onDownloadReviewReport: downloadReviewReport,
        onOpenCases: () => window.open(tmsTestPlanUrl, "_blank", "noopener,noreferrer"),
        onTogglePinned: () => {
          togglePinnedAnalysisSession(sessionId);
          setPinnedRevision((revision) => revision + 1);
        },
        onSubmitReviewItemFeedback: submitReviewItemFeedback,
         onOpenQuestionDetails: (question) =>
           openDrawer({kind: "question", question}),
         onOpenZoneDetails: (zone) => openDrawer({kind: "zone", zone}),
         onOpenSectionDetails: (section) =>
           openDrawer({kind: "section", section}),
         onUpdateSectionSeverityFilter: (values) =>
           setSectionSeverityFilter(resolveSeverityFilter(values)),
         onUpdateZoneFindingTypeFilter: (values) =>
           setZoneFindingTypeFilter(
             resolveZoneFindingTypeFilter(values, drawerDetail),
           ),
         onUpdateZoneSeverityFilter: (values) =>
           setZoneSeverityFilter(resolveSeverityFilter(values)),
         onCloseDrawer: resetDrawerState,
       },
       onRetry,
     };
   }
