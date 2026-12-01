import {SessionExports} from "@/modules/analysis-result/ui/session-exports";
import {
  BookOpen,
  CircleCheck,
  Clock,
  Comment,
  CopyPicture,
  Eye,
  FaceRobot,
  FileText,
  Files,
  GraphNode,
  ListCheck,
  Minus,
  PlayFill,
  Sliders,
  Xmark,
} from "@gravity-ui/icons";
import {
  Button,
  Icon,
  Loader,
  Popup,
  Text,
  TextArea,
  useToaster,
} from "@gravity-ui/uikit";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createPortal} from "react-dom";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {CSSProperties, PointerEvent as ReactPointerEvent, ReactNode} from "react";
import {useLocation} from "wouter";

import "@/modules/analysis-create/styles/create-analysis-form/create-analysis-form.css";
import "@/modules/analysis-session/styles/analysis-progress-listing/analysis-progress-listing.css";
import {ANALYSIS_STAGE_LABELS} from "@/modules/analysis-session/constants";
import type {
  AiProviderReadinessSnapshot,
  AnalysisProblem,
  AnalysisProblemsSummary,
} from "@/modules/analysis-diagnostics/domain/analysis-problems/analysis-problems.types";
import {
  getAiProviderReadiness,
  getAnalysisProblems,
  refreshAiProviderReadiness,
} from "@/modules/analysis-diagnostics/repository/analysis-problems/analysis-problems.repository";
import type {AnalysisResultArtifact} from "@/modules/analysis-result/domain/analysis-result/analysis-result.types";
import {downloadAnalysisReviewReport} from "@/modules/analysis-result/service/review-report-download/review-report-download.service";
import type {ProgressEvent} from "@/modules/analysis-session/domain/progress-event/progress-event.types";
import {
  cancelAnalysisSession,
} from "@/modules/analysis-session/repository/analysis-session-status/analysis-session-status.repository";
import {getAnalysisSessionActions} from "@/modules/analysis-session/service/analysis-session-actions/analysis-session-actions.service";
import {isTerminalSessionStatus} from "@/modules/analysis-session/service/terminal-session-status/terminal-session-status.service";
import {
  ProgressEventMarkdownText,
  ProgressEventVlmDetailsHelp,
  ProgressEventVlmImagePreview,
} from "@/modules/analysis-session/ui/blocks/analysis-progress-listing";
import {
  AnalysisSessionTopbarOverflowActions,
  AnalysisSessionTopbarProgress,
} from "@/modules/analysis-session/ui/items/analysis-session-topbar-progress";
import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
import {AnalysisVisualTraceControl} from "@/modules/analysis-visual-trace/ui/analysis-visual-trace-control";
import type {
  AnalysisPipelineDraft,
  AnalysisPipelineDraftNode,
} from "@/modules/analysis-create/domain/analysis-pipeline-draft/analysis-pipeline-draft.types";
import {previewAnalysisPipeline} from "@/modules/analysis-create/service/analysis-pipeline-draft/analysis-pipeline-draft.service";
import {CreateAnalysisDocumentationSources} from "@/modules/analysis-create/ui/blocks/create-analysis-documentation-sources";
import {CreateAnalysisTemplateApplicabilityDialog} from "@/modules/analysis-create/ui/dialogs/create-analysis-template-applicability-dialog";
import {CreateAnalysisTemplateCatalogDialog} from "@/modules/analysis-create/ui/dialogs/create-analysis-template-catalog-dialog";
import {CreateDocumentationBindingDialog} from "@/modules/analysis-create/ui/dialogs/create-documentation-binding-dialog";
import {CreateAnalysisModelSelector} from "@/modules/analysis-create/ui/items/create-analysis-model-selector";
import {CreateAnalysisSubmitButton} from "@/modules/analysis-create/ui/items/create-analysis-submit-button";
import {CreateAnalysisLanguagePanel} from "@/modules/analysis-create/ui/panels";
import {CreateAnalysisRequirementsPanel} from "@/modules/analysis-create/ui/panels/create-analysis-requirements-panel";
import {TrackerReferences} from "@/modules/analysis-create/ui/tracker-references";
import {getResultCasesUrl} from "@/shared/config/tms-test-cases-url/tms-test-cases-url";
import {useApplicationI18n} from "@/shared/i18n";
import {resolveErrorMessage} from "@/shared/service/error-message/error-message.service";
import sovaLogo from "@/shared/assets/brand/logo/sova.png";
import trackerLogo from "@/shared/assets/icons/issue.svg";

import {useCreateAnalysisFormPortalRoots} from "../hook/create-analysis-form.hook";
import {useAnalysisWorkflowRuntime} from "../runtime/use-analysis-workflow-runtime";
import type {CreateAnalysisFormProps} from "../types/create-analysis-form.types";

type DrawerKind = "task" | "configuration" | null;
type WorkflowNodePosition = Readonly<{x: number; y: number}>;
type WorkflowBounds = Readonly<{
  width: number;
  height: number;
  offsetX: number;
  offsetY: number;
  centerX: number;
  centerY: number;
}>;
type DraggingWorkflowNode = Readonly<{
  nodeId: string;
  lastClientX: number;
  lastClientY: number;
}>;
type WorkflowRuntimeActionStatus =
  | "pending"
  | "running"
  | "completed"
  | "warning"
  | "failed"
  | "cancelled";
type WorkflowRuntimeActionItem = Readonly<{
  title: string;
  detail: string | null;
  status: WorkflowRuntimeActionStatus | null;
  kind: string | null;
}>;

const MIN_CANVAS_WIDTH = 3600;
const MIN_CANVAS_HEIGHT = 2200;
const NODE_WIDTH = 236;
const NODE_HEIGHT = 86;
const MIN_WORKFLOW_ZOOM = 0.15;
const MAX_WORKFLOW_ZOOM = 5;
const CANVAS_PADDING = 520;
const DRAG_AUTOSCROLL_EDGE_PX = 72;
const DRAG_AUTOSCROLL_STEP_PX = 24;
const ACTIVE_ANALYSIS_JOBS_QUERY_KEY = ["analysis-active-jobs"] as const;
const ACTIVE_ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history-active-state"] as const;
const ANALYSIS_HISTORY_QUERY_KEY = ["analysis-history"] as const;
const ANALYSIS_PROBLEMS_QUERY_KEY = ["analysis-problems"] as const;
const AI_PROVIDER_READINESS_QUERY_KEY = ["ai-provider-readiness"] as const;
const REQUIREMENTS_REVIEW_SCHEMA_INVALID_CODE =
  "AI_REQUIREMENTS_REVIEW_SCHEMA_INVALID";
const REQUIREMENTS_REVIEW_CONTEXT_PROBLEM_MESSAGE =
  "SOVA не смогла собрать валидный requirements review по текущей задаче. Добавьте описание, acceptance criteria, дочерние задачи, комментарии или документацию и запустите run заново.";

export function CreateAnalysisForm(props: CreateAnalysisFormProps) {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const {submitSlotRoot} = useCreateAnalysisFormPortalRoots();
  const toaster = useToaster();
  const {t} = useApplicationI18n();
  const createCopy = t.analysisCreate;
  const runtime = useAnalysisWorkflowRuntime(props.runtimeSessionId);
  const problemsQuery = useQuery({
    queryKey: ANALYSIS_PROBLEMS_QUERY_KEY,
    queryFn: getAnalysisProblems,
    refetchInterval: 15_000,
    staleTime: 5_000,
  });
  const aiProviderReadinessQuery = useQuery({
    queryKey: AI_PROVIDER_READINESS_QUERY_KEY,
    queryFn: getAiProviderReadiness,
    refetchInterval: 10_000,
    staleTime: 5_000,
  });
  const refreshAiProviderReadinessMutation = useMutation({
    mutationFn: refreshAiProviderReadiness,
    onSuccess: (snapshot) => {
      queryClient.setQueryData(AI_PROVIDER_READINESS_QUERY_KEY, snapshot);
      void queryClient.invalidateQueries({queryKey: ANALYSIS_PROBLEMS_QUERY_KEY});
    },
  });
  const runtimeWorkflow = runtime.session?.workflow ?? null;
  const runtimeContextProblem = useMemo(
    () => buildRuntimeContextProblem(runtime.events),
    [runtime.events],
  );
  const problemsSummary = useMemo(
    () =>
      mergeAnalysisProblemsSummary(
        problemsQuery.data ?? null,
        runtimeContextProblem,
      ),
    [problemsQuery.data, runtimeContextProblem],
  );
  const sessionActions = runtime.session
    ? getAnalysisSessionActions(runtime.session)
    : null;
  const applicabilityDialogStatus =
    props.applicabilityDialog?.status ?? "warning";
  const [activeDrawer, setActiveDrawer] = useState<DrawerKind>(null);
  const [zoom, setZoom] = useState(0.82);
  const [pipelineDraft, setPipelineDraft] =
    useState<AnalysisPipelineDraft | null>(null);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [isDraftPreparing, setIsDraftPreparing] = useState(false);
  const [draftRequestNonce, setDraftRequestNonce] = useState(0);
  const [savedTaskFingerprint, setSavedTaskFingerprint] =
    useState<string | null>(null);
  const [savedConfigurationFingerprint, setSavedConfigurationFingerprint] =
    useState<string | null>(null);
  const [manualNodePositions, setManualNodePositions] = useState<
    Record<string, WorkflowNodePosition>
  >({});
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [focusedRuntimeNodeId, setFocusedRuntimeNodeId] =
    useState<string | null>(null);
  const [hasLaunchStarted, setHasLaunchStarted] = useState(false);
  const pipelineIdRef = useRef(createPipelineId());
  const stablePipelineDraftRef = useRef<AnalysisPipelineDraft | null>(null);
  const canvasShellRef = useRef<HTMLElement | null>(null);
  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const draggingNodeRef = useRef<DraggingWorkflowNode | null>(null);
  const centeredDraftRef = useRef<AnalysisPipelineDraft | null>(null);
  const focusedRuntimeSequenceRef = useRef<number | null>(null);
  const lastProblemsRefreshKeyRef = useRef<string | null>(null);
  const taskFingerprint = usePipelineTaskFingerprint(props);
  const configurationFingerprint = usePipelineConfigurationFingerprint(props);
  const isTaskSaved =
    props.trackerReferences.length > 0 &&
    savedTaskFingerprint === taskFingerprint;
  const isConfigurationSaved =
    savedConfigurationFingerprint === configurationFingerprint;
  const shouldPrepareDraft = isTaskSaved && isConfigurationSaved;
  const isRuntimeActive =
    Boolean(props.runtimeSessionId) || props.isLaunchPending || hasLaunchStarted;
  const isTerminalRuntimeSession = runtime.session
    ? isTerminalSessionStatus(runtime.session.status)
    : false;
  const shouldShowRuntimeLiveSurface =
    props.isLaunchPending ||
    Boolean(props.runtimeSessionId && runtime.session && !isTerminalRuntimeSession);
  const visiblePipelineDraft =
    runtimeWorkflow ??
    pipelineDraft ??
    (isRuntimeActive ? stablePipelineDraftRef.current : null);
  const cancelMutation = useMutation({
    mutationFn: (sessionId: string) => cancelAnalysisSession(sessionId),
    onSuccess: (session) => {
      void queryClient.setQueryData(["analysis-session", session.sessionId], session);
      void queryClient.invalidateQueries({queryKey: ACTIVE_ANALYSIS_JOBS_QUERY_KEY});
      void queryClient.invalidateQueries({queryKey: ACTIVE_ANALYSIS_HISTORY_QUERY_KEY});
      void queryClient.invalidateQueries({queryKey: ANALYSIS_HISTORY_QUERY_KEY});
      toaster.add({
        name: `analysis-workflow-cancel-success-${session.sessionId}`,
        title: "Пайплайн отменён",
        content: "SOVA остановит выполнение на ближайшей безопасной точке.",
        theme: "warning",
      });
    },
    onError: (error: unknown) => {
      toaster.add({
        name: "analysis-workflow-cancel-error",
        title: "Не удалось отменить пайплайн",
        content: resolveErrorMessage(
          error,
          "Попробуйте повторить отмену через несколько секунд.",
        ),
        theme: "danger",
      });
    },
  });
  const canCancelRuntime =
    Boolean(props.runtimeSessionId) &&
    (!runtime.session ||
      runtime.session.status === "created" ||
      runtime.session.status === "running");
  const canOpenRuntimeResults =
    runtime.session !== null &&
    (runtime.session.status === "completed" ||
      runtime.session.status === "completed_with_warnings");
  const wikiUrl = resolveWikiPublicationUrl(runtime.session?.result ?? null);
  const zoomBy = useCallback(
    (
      resolveNextZoom: (currentZoom: number) => number,
      anchor?: Readonly<{clientX: number; clientY: number}>,
    ): void => {
      const viewport = canvasViewportRef.current;

      setZoom((currentZoom) => {
        const nextZoom = clampWorkflowZoom(resolveNextZoom(currentZoom));
        if (!viewport || Math.abs(nextZoom - currentZoom) < 0.001) {
          return nextZoom;
        }

        const viewportRect = viewport.getBoundingClientRect();
        const anchorX = anchor
          ? Math.min(
              Math.max(anchor.clientX - viewportRect.left, 0),
              viewport.clientWidth,
            )
          : viewport.clientWidth / 2;
        const anchorY = anchor
          ? Math.min(
              Math.max(anchor.clientY - viewportRect.top, 0),
              viewport.clientHeight,
            )
          : viewport.clientHeight / 2;
        const contentX = (viewport.scrollLeft + anchorX) / currentZoom;
        const contentY = (viewport.scrollTop + anchorY) / currentZoom;

        window.requestAnimationFrame(() => {
          viewport.scrollLeft = Math.max(0, contentX * nextZoom - anchorX);
          viewport.scrollTop = Math.max(0, contentY * nextZoom - anchorY);
        });

        return nextZoom;
      });
    },
    [],
  );

  useEffect(() => {
    if (!runtime.session || !isTerminalRuntimeSession) return undefined;

    const refreshKey = `${runtime.session.sessionId}:${runtime.session.status}`;
    if (lastProblemsRefreshKeyRef.current === refreshKey) return undefined;

    lastProblemsRefreshKeyRef.current = refreshKey;

    const refreshProblems = (): void => {
      void queryClient.invalidateQueries({queryKey: ANALYSIS_PROBLEMS_QUERY_KEY});
    };

    refreshProblems();
    const timeoutId = window.setTimeout(refreshProblems, 1_200);

    return () => window.clearTimeout(timeoutId);
  }, [
    isTerminalRuntimeSession,
    queryClient,
    runtime.session?.sessionId,
    runtime.session?.status,
  ]);

  useEffect(() => {
    const element = canvasViewportRef.current;
    if (!element) return;

    const handleWheel = (event: WheelEvent): void => {
      if (!event.ctrlKey) return;

      event.preventDefault();
      event.stopPropagation();
      const factor = event.deltaY > 0 ? 0.92 : 1.08;

      zoomBy((current) => current * factor, {
        clientX: event.clientX,
        clientY: event.clientY,
      });
    };
    const wheelOptions: AddEventListenerOptions = {
      passive: false,
      capture: true,
    };

    element.addEventListener("wheel", handleWheel, wheelOptions);

    return () => {
      element.removeEventListener("wheel", handleWheel, wheelOptions);
    };
  }, [zoomBy]);

  useEffect(() => {
    if (pipelineDraft) {
      stablePipelineDraftRef.current = pipelineDraft;
    }
  }, [pipelineDraft]);

  useEffect(() => {
    if (!runtimeWorkflow) return;

    pipelineIdRef.current = runtimeWorkflow.pipelineId;
    stablePipelineDraftRef.current = runtimeWorkflow;
    centeredDraftRef.current = null;
  }, [runtimeWorkflow]);

  useEffect(() => {
    if (props.isLaunchPending || props.runtimeSessionId) {
      setHasLaunchStarted(true);
    }
  }, [props.isLaunchPending, props.runtimeSessionId]);

  useEffect(() => {
    if (props.isLaunchPending || props.runtimeSessionId || !hasLaunchStarted) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setHasLaunchStarted(false);
    }, 600);

    return () => window.clearTimeout(timeoutId);
  }, [hasLaunchStarted, props.isLaunchPending, props.runtimeSessionId]);

  useEffect(() => {
    if (!shouldPrepareDraft) {
      if (isRuntimeActive) return;

      setIsDraftPreparing(false);
      if (props.trackerReferences.length === 0 || !isTaskSaved) {
        setDraftError(null);
        setPipelineDraft(null);
        setManualNodePositions({});
      }
      return;
    }

    let cancelled = false;

    setIsDraftPreparing(true);
    setDraftError(null);

    previewAnalysisPipeline({
      pipelineId: pipelineIdRef.current,
      trackerReferences: props.trackerReferences,
      documentationBindings: props.documentationBindings.map((binding) => ({
        documentationUrl: binding.documentationUrl,
        trackerReference: binding.trackerReference,
      })),
      mode: props.mode,
      modelSelection: props.modelSelection,
      language: props.language,
      templateCode: props.selectedTemplateCode ?? undefined,
      populateTrackerTask: props.populateTrackerTask,
      publishTestCasesToTms:
        props.mode === "requirements_review"
          ? false
          : props.publishTestCasesToTms,
      wikiDocumentation: props.wikiDocumentation,
    })
      .then((draft) => {
        if (cancelled) return;

        pipelineIdRef.current = draft.pipelineId;
        setPipelineDraft(draft);
        setManualNodePositions({});
        centeredDraftRef.current = null;
      })
      .catch(() => {
        if (cancelled) return;

        setDraftError("Не удалось подготовить рабочий процесс");
      })
      .finally(() => {
        if (!cancelled) {
          setIsDraftPreparing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    configurationFingerprint,
    draftRequestNonce,
    isRuntimeActive,
    isTaskSaved,
    props.trackerReferences.length,
    shouldPrepareDraft,
    taskFingerprint,
  ]);

  const baseNodePositions = useMemo(() => {
    const positions = new Map<string, WorkflowNodePosition>();

    for (const node of visiblePipelineDraft?.nodes ?? []) {
      positions.set(node.id, {x: node.x, y: node.y});
    }

    return positions;
  }, [visiblePipelineDraft]);

  const workflowNodes = useMemo(
    () =>
      (visiblePipelineDraft?.nodes ?? []).map((node) => {
        const manualPosition = manualNodePositions[node.id];

        return manualPosition ? {...node, ...manualPosition} : node;
      }),
    [manualNodePositions, visiblePipelineDraft?.nodes],
  );

  const workflowBounds = useMemo<WorkflowBounds>(
    () => resolveWorkflowBounds(workflowNodes),
    [workflowNodes],
  );

  const renderedWorkflowNodes = useMemo(
    () =>
      workflowNodes.map((node) => ({
        ...node,
        x: node.x + workflowBounds.offsetX,
        y: node.y + workflowBounds.offsetY,
      })),
    [workflowBounds.offsetX, workflowBounds.offsetY, workflowNodes],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, AnalysisPipelineDraftNode>();

    for (const node of renderedWorkflowNodes) {
      map.set(node.id, node);
    }

    return map;
  }, [renderedWorkflowNodes]);
  const graphSize = workflowBounds;
  const pipelineId = visiblePipelineDraft?.pipelineId ?? pipelineIdRef.current;
  const backendSessionId = runtime.session?.sessionId ?? props.runtimeSessionId;
  const workflowContextLabel = isTerminalRuntimeSession
    ? "Завершённый workflow"
    : isRuntimeActive
    ? "Сбор AI-контекста"
    : "Подготовка AI-контекста";
  const runtimeFocusEvent = useMemo(
    () => resolveRuntimeFocusEvent(runtime.events),
    [runtime.events],
  );
  const saveTaskSilently = (): boolean => {
    if (props.trackerReferences.length === 0) {
      return false;
    }

    const isSameTask = savedTaskFingerprint === taskFingerprint;

    setSavedTaskFingerprint(taskFingerprint);

    if (!isSameTask) {
      setSavedConfigurationFingerprint(null);
      setPipelineDraft(null);
      setManualNodePositions({});
      centeredDraftRef.current = null;
    }

    return true;
  };
  const handleTaskSave = (): void => {
    if (props.trackerReferences.length === 0) {
      toaster.add({
        name: "analysis-create-save-task-required",
        title: "Добавьте источник",
        content: "Сначала добавьте задачу или проект в рабочий процесс.",
        theme: "warning",
      });
      return;
    }

    saveTaskSilently();
    setActiveDrawer(null);
  };
  const handleConfigurationDrawerOpen = (): void => {
    if (!isTaskSaved && props.trackerReferences.length > 0) {
      saveTaskSilently();
    }

    setActiveDrawer("configuration");
  };
  const handleConfigurationSave = (): void => {
    if (!isTaskSaved) {
      const taskWasSaved = saveTaskSilently();

      if (!taskWasSaved) {
        toaster.add({
          name: "analysis-create-save-configuration-task-required",
          title: "Добавьте источник",
          content: "Перед подготовкой workflow нужно добавить исходный источник.",
          theme: "warning",
        });
        return;
      }
    }

    if (isConfigurationSaved && visiblePipelineDraft) {
      setDraftError(null);
      setActiveDrawer(null);
      return;
    }

    setDraftError(null);
    setIsDraftPreparing(true);
    setSavedConfigurationFingerprint(configurationFingerprint);
    setDraftRequestNonce((current) => current + 1);
    setActiveDrawer(null);
  };
  const handleNodeDragStart = (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ): void => {
    if (event.button !== 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingNodeRef.current = {
      nodeId,
      lastClientX: event.clientX,
      lastClientY: event.clientY,
    };
    setDraggingNodeId(nodeId);
  };
  const handleNodeDragMove = (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ): void => {
    const draggingNode = draggingNodeRef.current;

    if (!draggingNode || draggingNode.nodeId !== nodeId) return;

    event.preventDefault();
    const deltaX = (event.clientX - draggingNode.lastClientX) / zoom;
    const deltaY = (event.clientY - draggingNode.lastClientY) / zoom;

    draggingNodeRef.current = {
      ...draggingNode,
      lastClientX: event.clientX,
      lastClientY: event.clientY,
    };

    setManualNodePositions((current) => {
      const currentPosition =
        current[nodeId] ?? baseNodePositions.get(nodeId);

      if (!currentPosition) return current;

      return {
        ...current,
        [nodeId]: {
          x: currentPosition.x + deltaX,
          y: currentPosition.y + deltaY,
        },
      };
    });

    autoscrollCanvasWhileDragging(event, canvasViewportRef.current);
  };
  const handleNodeDragEnd = (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ): void => {
    const draggingNode = draggingNodeRef.current;

    if (!draggingNode || draggingNode.nodeId !== nodeId) return;

    draggingNodeRef.current = null;
    setDraggingNodeId(null);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const handleSubmit = (): void => {
    if (isRuntimeActive || props.isLaunchPending) {
      return;
    }
    if (!isTaskSaved) {
      toaster.add({
        name: "analysis-create-launch-task-required",
        title: "Добавьте источник",
        content: "Чтобы запустить анализ, сначала добавьте и сохраните источник.",
        theme: "warning",
      });
      return;
    }
    if (!isConfigurationSaved) {
      toaster.add({
        name: "analysis-create-launch-configuration-required",
        title: "Выберите конфигурацию",
        content: "Настройте запуск и нажмите «Сохранить конфигурацию».",
        theme: "warning",
      });
      return;
    }
    if (!visiblePipelineDraft || isDraftPreparing) {
      toaster.add({
        name: "analysis-create-launch-workflow-required",
        title: "Workflow ещё готовится",
        content: "Дождитесь, пока SOVA построит рабочий процесс.",
        theme: "warning",
      });
      return;
    }

    props.onSubmit();
  };

  useEffect(() => {
    if (!isRuntimeActive || !runtimeFocusEvent) return;
    if (!visiblePipelineDraft || renderedWorkflowNodes.length === 0) return;
    if (focusedRuntimeSequenceRef.current === runtimeFocusEvent.sequence) {
      return;
    }

    const node = resolveRuntimeFocusNode(runtimeFocusEvent, nodeMap);
    const viewport = canvasViewportRef.current;
    if (!node || !viewport) return;

    focusedRuntimeSequenceRef.current = runtimeFocusEvent.sequence;
    setFocusedRuntimeNodeId(node.id);

    const nextZoom = clampWorkflowZoom(Math.min(Math.max(zoom, 0.9), 1.15));

    if (Math.abs(nextZoom - zoom) > 0.01) {
      setZoom(nextZoom);
    }

    const animationFrameId = window.requestAnimationFrame(() => {
      viewport.scrollTo({
        left: Math.max(
          0,
          (node.x + NODE_WIDTH / 2) * nextZoom - viewport.clientWidth / 2,
        ),
        top: Math.max(
          0,
          (node.y + NODE_HEIGHT / 2) * nextZoom - viewport.clientHeight / 2,
        ),
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [
    isRuntimeActive,
    nodeMap,
    renderedWorkflowNodes.length,
    runtimeFocusEvent,
    visiblePipelineDraft,
    zoom,
  ]);

  useEffect(() => {
    const viewport = canvasViewportRef.current;

    if (
      !viewport ||
      !visiblePipelineDraft ||
      centeredDraftRef.current === visiblePipelineDraft
    ) {
      return;
    }

    const animationFrameId = window.requestAnimationFrame(() => {
      viewport.scrollLeft = Math.max(
        0,
        workflowBounds.centerX * zoom - viewport.clientWidth / 2,
      );
      viewport.scrollTop = Math.max(
        0,
        workflowBounds.centerY * zoom - viewport.clientHeight / 2,
      );
      centeredDraftRef.current = visiblePipelineDraft;
    });

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [visiblePipelineDraft, workflowBounds.centerX, workflowBounds.centerY, zoom]);

  const handleCancelRuntime = (): void => {
    if (!props.runtimeSessionId || !canCancelRuntime) return;

    cancelMutation.mutate(props.runtimeSessionId);
  };
  const openRuntimeReview = (): void => {
    if (!runtime.session || !sessionActions?.canOpenReview) return;

    navigate(`/analysis/${runtime.session.sessionId}/review`);
  };
  const downloadRuntimeReviewReport = (): void => {
    if (!runtime.session || !sessionActions?.canOpenReview) return;

    void downloadAnalysisReviewReport(runtime.session.sessionId).catch(
      (error: unknown) => {
        toaster.add({
          name: `runtime-review-report-download-error-${runtime.session?.sessionId ?? "unknown"}`,
          title: "PDF не скачался",
          content: resolveErrorMessage(error, "Попробуйте повторить скачивание."),
          theme: "danger",
        });
      },
    );
  };
  const openRuntimeWiki = (): void => {
    const safeWikiUrl = sanitizeExternalHref(wikiUrl);
    if (!safeWikiUrl) return;

    window.open(safeWikiUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {submitSlotRoot
        ? createPortal(
            <div className="analysis-create-form__header-actions">
              <AnalysisProblemsTopbarButton
                summary={problemsSummary}
                readiness={aiProviderReadinessQuery.data ?? null}
                isReadinessRefreshing={
                  aiProviderReadinessQuery.isFetching ||
                  refreshAiProviderReadinessMutation.isPending
                }
                onRefreshReadiness={() => refreshAiProviderReadinessMutation.mutate()}
              />
              {isRuntimeActive ? (
                <>
                  <AnalysisSessionTopbarProgress
                    progressValue={runtime.progressValue}
                    progressTheme={canOpenRuntimeResults ? "success" : "info"}
                    isProgressLoading={runtime.isRunning}
                    canOpenReview={Boolean(sessionActions?.canOpenReview)}
                    canDownloadReviewReport={Boolean(sessionActions?.canOpenReview)}
                    canOpenCases={Boolean(sessionActions?.canOpenCases)}
                    wikiUrl={wikiUrl}
                    trackerKey={resolveRuntimeTrackerKey(runtime.session)}
                    canRetry={false}
                    retryOptions={[]}
                    isRetryPending={false}
                    onOpenReview={openRuntimeReview}
                    onDownloadReviewReport={downloadRuntimeReviewReport}
                    onOpenCases={() => {
                      if (runtime.session) window.open(
                        getResultCasesUrl(runtime.session.sessionId, runtime.session.result),
                        "_blank", "noopener,noreferrer",
                      );
                    }}
                    onOpenWiki={openRuntimeWiki}
                    onRetryAll={ignoreWorkflowRuntimeAction}
                    onRetryReference={ignoreWorkflowRuntimeAction}
                  />
                  {props.runtimeSessionId &&
                  runtime.session &&
                  !isTerminalRuntimeSession ? (
                    <AnalysisVisualTraceControl sessionId={props.runtimeSessionId} />
                  ) : props.isLaunchPending ? (
                    <Button
                      size="m"
                      view="flat"
                      disabled
                      className="analysis-create-workflow__launch-pending"
                    >
                      <span className="analysis-create-workflow__button-content">
                        <Loader size="s" />
                        <span>Запускаю SOVA</span>
                      </span>
                    </Button>
                  ) : null}
                  {runtime.session && isTerminalRuntimeSession && <SessionExports sessionId={runtime.session.sessionId} />}
                  <AnalysisSessionTopbarOverflowActions
                    canCancel={canCancelRuntime}
                    isCancelPending={cancelMutation.isPending}
                    onCancel={handleCancelRuntime}
                  />
                </>
              ) : (
                <>
                  <CreateAnalysisModelSelector
                    selection={props.modelSelection}
                    activeLabel={props.modelSelectionLabel}
                    internalOptions={props.internalModelOptions}
                    externalOptions={props.externalModelOptions}
                    onModeSelect={props.onModelModeSelect}
                    onInternalModelSelect={props.onInternalModelSelect}
                  />
                  <CreateAnalysisSubmitButton onSubmit={handleSubmit} />
                </>
              )}
            </div>,
            submitSlotRoot,
          )
        : null}

      <CreateDocumentationBindingDialog
        open={props.isDocumentationBindingDialogOpen}
        pendingBindings={props.pendingDocumentationBindings}
        trackerReferences={props.trackerReferences}
        onClose={props.onDocumentationBindingDialogClose}
        onConfirm={props.onDocumentationBindingDialogConfirm}
        onTrackerReferenceChange={
          props.onPendingDocumentationTrackerReferenceChange
        }
      />

      <CreateAnalysisTemplateCatalogDialog
        open={props.isTemplateCatalogDialogOpen}
        templates={props.templates}
        selectedTemplateCode={props.selectedTemplateCode}
        mode={props.mode}
        isLoading={props.isTemplatesLoading}
        errorMessage={props.templatesErrorMessage}
        onClose={props.onTemplateCatalogDialogClose}
        onSelect={props.onTemplateSelect}
        onRetry={props.onTemplatesRetry}
      />

      <CreateAnalysisTemplateApplicabilityDialog
        open={Boolean(props.applicabilityDialog)}
        status={applicabilityDialogStatus}
        messages={props.applicabilityDialog?.messages ?? []}
        onClose={props.onApplicabilityDialogClose}
        onWarningConfirm={props.onApplicabilityWarningConfirm}
      />

      <div className="analysis-create-workflow">
        <header className="analysis-create-workflow__editor-header">
          <nav
            className="analysis-create-workflow__context-nav"
            aria-label="Контекст рабочего процесса"
          >
            <ol className="analysis-create-workflow__context-list">
              <li className="analysis-create-workflow__context-item">
                <Text
                  as="span"
                  variant="body-1"
                  className="analysis-create-workflow__context-primary"
                >
                  SOVA Agent
                </Text>
              </li>

              <li
                className="analysis-create-workflow__context-separator"
                aria-hidden="true"
              >
                /
              </li>

              <li className="analysis-create-workflow__context-item">
                <Text
                  as="span"
                  variant="body-1"
                  className="analysis-create-workflow__context-current"
                >
                  {pipelineId}
                </Text>
              </li>

              {backendSessionId ? (
                <>
                  <li
                    className="analysis-create-workflow__context-separator"
                    aria-hidden="true"
                  >
                    /
                  </li>

                  <li className="analysis-create-workflow__context-item">
                    <Text
                      as="span"
                      variant="body-1"
                      className="analysis-create-workflow__context-current"
                    >
                      {backendSessionId}
                    </Text>
                  </li>
                </>
              ) : null}

              <li
                className="analysis-create-workflow__context-separator"
                aria-hidden="true"
              >
                /
              </li>

              <li className="analysis-create-workflow__context-item">
                <Text
                  as="span"
                  variant="body-1"
                  className="analysis-create-workflow__context-current"
                >
                  {workflowContextLabel}
                </Text>
              </li>
            </ol>
          </nav>

          {!isRuntimeActive ? (
            <div className="analysis-create-workflow__editor-actions">
              <Button
                size="m"
                view="outlined"
                onClick={() => setActiveDrawer("task")}
              >
                <span className="analysis-create-workflow__button-content">
                  <Icon data={FileText} size={16} />
                  <span>Добавить задачу</span>
                </span>
              </Button>

              <Button
                size="m"
                view="outlined"
                onClick={handleConfigurationDrawerOpen}
              >
                <span className="analysis-create-workflow__button-content">
                  <Icon data={Sliders} size={16} />
                  <span>Конфигурация запуска</span>
                </span>
              </Button>
            </div>
          ) : null}
        </header>
        <div className="analysis-create-workflow__header-rail" aria-hidden="true" />

        <main
          ref={canvasShellRef}
          className={
            isRuntimeActive
              ? shouldShowRuntimeLiveSurface
                ? "analysis-create-workflow__canvas-shell analysis-create-workflow__canvas-shell--runtime"
                : "analysis-create-workflow__canvas-shell"
              : "analysis-create-workflow__canvas-shell"
          }
        >
          <div
            ref={canvasViewportRef}
            className="analysis-create-workflow__canvas-viewport"
          >
            <div
              className="analysis-create-workflow__canvas-plane"
              style={{
                width: graphSize.width * zoom,
                height: graphSize.height * zoom,
              }}
            >
              <div
                className="analysis-create-workflow__graph"
                style={{
                  width: graphSize.width,
                  height: graphSize.height,
                  transform: `scale(${zoom})`,
                }}
              >
                {visiblePipelineDraft ? (
                  <>
                    <svg
                      className="analysis-create-workflow__edges"
                      width={graphSize.width}
                      height={graphSize.height}
                      viewBox={`0 0 ${graphSize.width} ${graphSize.height}`}
                      aria-hidden="true"
                    >
                      {visiblePipelineDraft.edges.map((edge) => {
                        const from = nodeMap.get(edge.from);
                        const to = nodeMap.get(edge.to);

                        if (!from || !to) return null;

                        const x1 = from.x + NODE_WIDTH;
                        const y1 = from.y + NODE_HEIGHT / 2;
                        const x2 = to.x;
                        const y2 = to.y + NODE_HEIGHT / 2;
                        const mid = Math.max((x2 - x1) * 0.55, 80);

                        return (
                          <path
                            key={edge.id}
                            className="analysis-create-workflow__edge"
                            d={`M ${x1} ${y1} C ${x1 + mid} ${y1}, ${x2 - mid} ${y2}, ${x2} ${y2}`}
                          />
                        );
                      })}
                    </svg>

                    {renderedWorkflowNodes.map((node) => (
                      <WorkflowNode
                        key={node.id}
                        node={node}
                        isDragging={draggingNodeId === node.id}
                        isRuntimeFocused={focusedRuntimeNodeId === node.id}
                        onDragStart={handleNodeDragStart}
                        onDragMove={handleNodeDragMove}
                        onDragEnd={handleNodeDragEnd}
                      />
                    ))}
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {!visiblePipelineDraft && !isRuntimeActive ? <WorkflowHintCard /> : null}

          {visiblePipelineDraft ? (
            <div className="analysis-create-workflow__zoom">
              <button
                type="button"
                aria-label="Уменьшить масштаб"
                onClick={() => zoomBy((current) => current - 0.1)}
              >
                <Icon data={Minus} size={16} />
              </button>
              <span>{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                aria-label="Увеличить масштаб"
                onClick={() => zoomBy((current) => current + 0.1)}
              >
                +
              </button>
            </div>
          ) : null}

          {draftError ? (
            <div className="analysis-create-workflow__draft-error">
              {draftError}
            </div>
          ) : null}

          <WorkflowDrawer
            open={!isRuntimeActive && activeDrawer !== null}
            title={
              activeDrawer === "task"
                ? "Добавить задачу"
                : "Конфигурация запуска"
            }
            onClose={() => setActiveDrawer(null)}
          >
            {activeDrawer === "task" ? (
              <TaskDrawerContent
                props={props}
                onSave={handleTaskSave}
              />
            ) : (
              <ConfigurationDrawerContent
                props={props}
                onSave={handleConfigurationSave}
              />
            )}
          </WorkflowDrawer>

          {shouldShowRuntimeLiveSurface ? (
            <WorkflowRuntimeSidebar
              runtime={runtime}
            />
          ) : null}
        </main>

        {isDraftPreparing && !isRuntimeActive ? (
          <PreparingOverlay text="SOVA строит рабочий процесс" />
        ) : null}

        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="analysis-create-workflow__signature"
        >
          {createCopy.signature}
        </Text>
      </div>
    </>
  );
}

function AnalysisProblemsTopbarButton({
  isReadinessRefreshing,
  onRefreshReadiness,
  readiness,
  summary,
}: Readonly<{
  isReadinessRefreshing: boolean;
  onRefreshReadiness: () => void;
  readiness: AiProviderReadinessSnapshot | null;
  summary: AnalysisProblemsSummary | null;
}>) {
  const [anchorElement, setAnchorElement] =
    useState<HTMLButtonElement | null>(null);
  const shouldShowReadiness = shouldShowAiProviderReadiness(readiness);
  const totalProblems = (summary?.total ?? 0) + (shouldShowReadiness ? 1 : 0);

  if (totalProblems === 0) return null;

  const closePopup = (): void => {
    setAnchorElement(null);
  };

  return (
    <>
      <Button
        size="m"
        view="outlined"
        className="analysis-create-workflow__problem-button"
        onClick={(event) => {
          setAnchorElement((current) => (current ? null : event.currentTarget));
        }}
      >
        <span className="analysis-create-workflow__button-content">
          <span>{formatProblemsButtonLabel(totalProblems)}</span>
        </span>
      </Button>

      <Popup
        open={anchorElement !== null}
        anchorElement={anchorElement}
        placement={["bottom-end", "bottom-start"]}
        strategy="fixed"
        hasArrow
        className="analysis-create-workflow__problem-popup"
        onOpenChange={(open) => {
          if (!open) closePopup();
        }}
      >
        <div className="analysis-create-workflow__problem-menu">
          <div className="analysis-create-workflow__problem-menu-header">
            <Text as="strong" variant="subheader-1">
              Проблемы запуска
            </Text>
            <Text as="span" variant="caption-2" color="secondary">
              Доступность AI-провайдера, healthcheck моделей и runtime-сбои
            </Text>
          </div>

          <div className="analysis-create-workflow__problem-list">
            {shouldShowReadiness && readiness ? (
              <AiProviderReadinessItem
                readiness={readiness}
                isRefreshing={isReadinessRefreshing}
                onRefresh={onRefreshReadiness}
              />
            ) : null}

            {summary?.problems.map((problem) => (
              <AnalysisProblemItem key={problem.id} problem={problem} />
            ))}
          </div>
        </div>
      </Popup>
    </>
  );
}

function AiProviderReadinessItem({
  isRefreshing,
  onRefresh,
  readiness,
}: Readonly<{
  isRefreshing: boolean;
  onRefresh: () => void;
  readiness: AiProviderReadinessSnapshot;
}>) {
  const isCritical = readiness.status === "blocked" || !readiness.retryable;

  return (
    <article
      className={`analysis-create-workflow__problem-item analysis-create-workflow__problem-item--provider analysis-create-workflow__problem-item--${
        isCritical ? "critical" : "warning"
      }`}
    >
      <div className="analysis-create-workflow__problem-item-header analysis-create-workflow__problem-item-header--with-action">
        <span
          aria-hidden="true"
          className="analysis-create-workflow__problem-severity-dot"
        />
        <Text
          as="strong"
          variant="body-2"
          className="analysis-create-workflow__problem-title"
        >
          {formatAiProviderReadinessTitle(readiness)}
        </Text>
        <Button
          size="s"
          view="flat"
          loading={isRefreshing}
          disabled={isRefreshing}
          className="analysis-create-workflow__problem-refresh"
          onClick={onRefresh}
        >
          Проверить
        </Button>
      </div>

      <Text
        as="span"
        variant="caption-2"
        color="secondary"
        className="analysis-create-workflow__problem-message"
      >
        {formatAiProviderReadinessMessage(readiness)}
      </Text>

      <div className="analysis-create-workflow__problem-meta">
        <span>{readiness.code ?? "AI_PROVIDER_PREFLIGHT"}</span>
        {readiness.statusCode ? <span>HTTP {readiness.statusCode}</span> : null}
        {readiness.reason ? <span>{readiness.reason}</span> : null}
        {readiness.nextCheckAt ? (
          <span>следующая проверка: {formatProblemTime(readiness.nextCheckAt)}</span>
        ) : null}
      </div>
    </article>
  );
}

function AnalysisProblemItem({
  problem,
}: Readonly<{
  problem: AnalysisProblem;
}>) {
  return (
    <article
      className={`analysis-create-workflow__problem-item analysis-create-workflow__problem-item--${problem.severity}`}
    >
      <div className="analysis-create-workflow__problem-item-header">
        <span
          aria-hidden="true"
          className="analysis-create-workflow__problem-severity-dot"
        />
        <Text
          as="strong"
          variant="body-2"
          className="analysis-create-workflow__problem-title"
        >
          {problem.title}
        </Text>
        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="analysis-create-workflow__problem-source"
        >
          {problem.source === "ai_healthcheck" ? "Healthcheck" : "Runtime"}
        </Text>
      </div>

      <Text
        as="span"
        variant="caption-2"
        color="secondary"
        className="analysis-create-workflow__problem-message"
      >
        {problem.message}
      </Text>

      <div className="analysis-create-workflow__problem-meta">
        {problem.model ? <span>{problem.model}</span> : null}
        {problem.statusCode ? <span>HTTP {problem.statusCode}</span> : null}
        <span>{problem.code}</span>
        {problem.count > 1 ? <span>повторов: {problem.count}</span> : null}
        <span>{formatProblemTime(problem.lastSeenAt)}</span>
      </div>
    </article>
  );
}

function WorkflowNode({
  node,
  isDragging,
  isRuntimeFocused,
  onDragStart,
  onDragMove,
  onDragEnd,
}: Readonly<{
  node: AnalysisPipelineDraftNode;
  isDragging: boolean;
  isRuntimeFocused: boolean;
  onDragStart: (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ) => void;
  onDragMove: (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ) => void;
  onDragEnd: (
    event: ReactPointerEvent<HTMLElement>,
    nodeId: string,
  ) => void;
}>) {
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const [isSubtitleTruncated, setIsSubtitleTruncated] = useState(false);
  const fullNodeText = [node.label, node.subtitle].filter(Boolean).join("\n");

  useLayoutEffect(() => {
    const subtitleElement = subtitleRef.current;
    if (!subtitleElement) {
      setIsSubtitleTruncated(false);
      return undefined;
    }

    const updateTruncationState = (): void => {
      setIsSubtitleTruncated(
        subtitleElement.scrollHeight > subtitleElement.clientHeight + 1 ||
          subtitleElement.scrollWidth > subtitleElement.clientWidth + 1,
      );
    };

    updateTruncationState();

    if (typeof ResizeObserver === "undefined") {
      return undefined;
    }

    const resizeObserver = new ResizeObserver(updateTruncationState);
    resizeObserver.observe(subtitleElement);

    return () => resizeObserver.disconnect();
  }, [node.subtitle]);

  return (
    <article
      className={[
        "analysis-create-workflow__node",
        `analysis-create-workflow__node--${node.tone}`,
        isDragging ? "analysis-create-workflow__node--dragging" : null,
        isRuntimeFocused ? "analysis-create-workflow__node--runtime-focused" : null,
      ].filter(Boolean).join(" ")}
      style={{left: node.x, top: node.y}}
      onPointerDown={(event) => onDragStart(event, node.id)}
      onPointerMove={(event) => onDragMove(event, node.id)}
      onPointerUp={(event) => onDragEnd(event, node.id)}
      onPointerCancel={(event) => onDragEnd(event, node.id)}
    >
      <WorkflowNodeIcon kind={node.kind} />
      <span className="analysis-create-workflow__node-copy">
        <Text
          as="span"
          variant="body-2"
          className="analysis-create-workflow__node-title"
        >
          {node.label}
        </Text>
        <Text
          as="span"
          variant="caption-2"
          color="secondary"
          className="analysis-create-workflow__node-subtitle"
          ref={subtitleRef}
        >
          {node.subtitle}
        </Text>
      </span>
      {isSubtitleTruncated ? (
        <button
          type="button"
          className="analysis-create-workflow__node-help"
          aria-label="Показать полный текст блока workflow"
          title={fullNodeText}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          ?
          <span
            className="analysis-create-workflow__node-tooltip"
            role="tooltip"
          >
            {fullNodeText}
          </span>
        </button>
      ) : null}
    </article>
  );
}

function WorkflowNodeIcon({
  kind,
}: Readonly<{kind: AnalysisPipelineDraftNode["kind"]}>) {
  if (kind === "start") {
    return (
      <span
        aria-hidden="true"
        className={`analysis-create-workflow__node-kind analysis-create-workflow__node-kind--${kind}`}
      >
        <img src={sovaLogo} alt="" />
      </span>
    );
  }

  if (kind === "tracker") {
    return (
      <span
        aria-hidden="true"
        className={`analysis-create-workflow__node-kind analysis-create-workflow__node-kind--${kind}`}
      >
        <img src={trackerLogo} alt="" />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`analysis-create-workflow__node-kind analysis-create-workflow__node-kind--${kind}`}
    >
      <Icon data={resolveWorkflowNodeIcon(kind)} size={15} />
    </span>
  );
}

function WorkflowRuntimeSidebar({
  runtime,
}: Readonly<{
  runtime: ReturnType<typeof useAnalysisWorkflowRuntime>;
}>) {
  const events = [...runtime.events].reverse();
  const stageLabel = runtime.session
    ? ANALYSIS_STAGE_LABELS[runtime.session.stage]
    : "Ожидание событий";

  return (
    <aside className="analysis-create-workflow__runtime-sidebar">
      <header className="analysis-create-workflow__runtime-header">
        <Text as="h2" variant="subheader-2">
          {stageLabel}
        </Text>
        <Text as="span" variant="caption-2" color="secondary">
          Карта автоматически фокусируется на шагах агента
        </Text>
      </header>

      <div className="analysis-create-workflow__runtime-events">
        {events.length > 0 ? (
          events.map((event) => (
            <article
              key={event.sequence}
              className={`analysis-create-workflow__runtime-event analysis-create-workflow__runtime-event--${event.status}`}
            >
              <WorkflowRuntimeEventPipeline event={event} />
              <ProgressEventVlmImagePreview
                event={event}
                className="analysis-create-workflow__runtime-vlm-image"
              />
              <div className="analysis-create-workflow__runtime-event-meta">
                <Text as="span" variant="caption-2" color="secondary">
                  {ANALYSIS_STAGE_LABELS[event.stage]} · {formatRuntimeEventTime(event.timestamp)}
                </Text>
                <ProgressEventVlmDetailsHelp event={event} />
              </div>
            </article>
          ))
        ) : (
          <div className="analysis-create-workflow__runtime-empty">
            <Loader size="s" />
            <Text as="span" variant="body-2" color="secondary">
              Жду первые события анализа
            </Text>
          </div>
        )}
      </div>
    </aside>
  );
}

function WorkflowRuntimeEventPipeline(props: Readonly<{
  event: ProgressEvent;
}>) {
  const actionItems = resolveWorkflowRuntimeActionItems(props.event);

  return (
    <div
      className={`analysis-create-workflow__runtime-action-pipeline ${
        actionItems.length > 1
          ? "analysis-create-workflow__runtime-action-pipeline--multi"
          : "analysis-create-workflow__runtime-action-pipeline--single"
      }`}
      aria-label={props.event.message}
      role="list"
    >
      {actionItems.map((item, index) => {
        const status = resolveWorkflowRuntimeActionStatus(
          item,
          props.event,
          index,
          actionItems.length,
        );

        return (
          <div
            key={`${props.event.sequence}-${index}-${item.title}`}
            className={`analysis-create-workflow__runtime-action analysis-create-workflow__runtime-action--${status}`}
            role="listitem"
            style={{
              "--analysis-create-runtime-action-index": index,
            } as CSSProperties}
          >
            <span
              className="analysis-create-workflow__runtime-action-marker"
              aria-hidden="true"
            >
              {renderWorkflowRuntimeActionMarker(status)}
            </span>
            <div className="analysis-create-workflow__runtime-action-copy">
              <Text
                as="span"
                variant="body-2"
                className="analysis-create-workflow__runtime-action-title"
              >
                {item.title}
              </Text>
              {item.detail ? (
                <ProgressEventMarkdownText
                  value={item.detail}
                  className="analysis-create-workflow__runtime-action-markdown"
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function resolveRuntimeFocusEvent(
  events: readonly ProgressEvent[],
): ProgressEvent | null {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];

    if (
      event.status === "completed" ||
      event.status === "failed" ||
      event.status === "warning" ||
      event.status === "cancelled" ||
      event.eventType.endsWith("_completed") ||
      event.eventType.endsWith("_failed") ||
      event.eventType === "session_cancelled"
    ) {
      return event;
    }
  }

  return null;
}

function resolveRuntimeFocusNode(
  event: ProgressEvent,
  nodeMap: ReadonlyMap<string, AnalysisPipelineDraftNode>,
): AnalysisPipelineDraftNode | null {
  const workflowNodeId = readRuntimePayloadString(event, "workflowNodeId");
  if (workflowNodeId) {
    const backendNode = nodeMap.get(workflowNodeId);
    if (backendNode) return backendNode;
  }

  const taskKey = resolveRuntimeTaskKey(event);
  const message = event.message.toLocaleLowerCase("ru-RU");
  const sourceType = readRuntimePayloadString(event, "sourceType")
    ?.toLocaleLowerCase("ru-RU");
  const candidates: string[] = [];

  if (taskKey) {
    if (sourceType?.includes("comment") || message.includes("комментар")) {
      candidates.push(`comments-${taskKey}`);
    }
    if (
      sourceType?.includes("image") ||
      sourceType?.includes("vlm") ||
      message.includes("картин") ||
      message.includes("vlm") ||
      message.includes("ocr")
    ) {
      candidates.push(`images-${taskKey}`);
    }
    if (
      sourceType?.includes("history") ||
      message.includes("истори")
    ) {
      candidates.push(`history-${taskKey}`);
    }
    if (
      sourceType?.includes("attachment") ||
      sourceType?.includes("document") ||
      message.includes("вложен") ||
      message.includes("документ") ||
      message.includes("pdf") ||
      message.includes("excel")
    ) {
      candidates.push(`attachments-${taskKey}`);
    }
    candidates.push(`task-${taskKey}`);
  }

  if (event.stage === "tracker_acquisition") {
    candidates.push("context");
  }
  if (event.stage === "documentation_acquisition") {
    candidates.push("context");
  }
  if (event.stage === "context_assembly") {
    candidates.push("context");
  }
  if (event.stage === "requirements_review") {
    candidates.push("review", "agent");
  }
  if (event.stage === "test_cases_generation") {
    candidates.push("test-cases", "tms-publication", "agent");
  }
  if (event.stage === "persistence") {
    if (message.includes("wiki") || message.includes("вики")) {
      candidates.push("wiki-publication");
    }
    if (message.includes("tms") || message.includes("тмс")) {
      candidates.push("tms-publication");
    }
    if (message.includes("tracker") || message.includes("трекер")) {
      candidates.push("tracker-publication");
    }
  }
  if (
    event.eventType === "agent_run_started" ||
    event.eventType === "agent_step_started" ||
    event.eventType === "agent_step_completed"
  ) {
    candidates.push("browser", "agent");
  }
  if (
    event.eventType === "analysis_completed" ||
    event.eventType === "session_completed" ||
    event.stage === "finished"
  ) {
    candidates.push("ready");
  }

  for (const candidate of candidates) {
    const node = nodeMap.get(candidate);
    if (node) return node;
  }

  return null;
}

function resolveRuntimeTaskKey(event: ProgressEvent): string | null {
  const raw =
    readRuntimePayloadString(event, "taskKey") ??
    readRuntimePayloadString(event, "trackerKey") ??
    readRuntimePayloadString(event, "rootKey") ??
    readRuntimePayloadString(event, "trackerReference");

  if (!raw) return null;

  try {
    const url = new URL(raw);
    const key = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean).pop();

    return key ? key.toUpperCase() : null;
  } catch {
    return raw.replace(/^tracker:/i, "").trim().toUpperCase();
  }
}

function readRuntimePayloadString(
  event: ProgressEvent,
  key: string,
): string | null {
  const value = event.payload?.[key];

  return value === null || value === undefined ? null : String(value);
}

function buildRuntimeContextProblem(
  events: readonly ProgressEvent[],
): AnalysisProblem | null {
  const event = findRequirementsReviewSchemaInvalidEvent(events);
  if (!event) return null;

  return {
    id: `runtime:requirements_review_context:${event.sessionId}:${event.sequence}`,
    source: "ai_runtime",
    severity: "warning",
    status: "active",
    title: "Недостаточно контекста для анализа",
    message: REQUIREMENTS_REVIEW_CONTEXT_PROBLEM_MESSAGE,
    code: REQUIREMENTS_REVIEW_SCHEMA_INVALID_CODE,
    model: readRuntimePayloadString(event, "model"),
    provider: readRuntimePayloadString(event, "provider"),
    role: "requirements_review",
    statusCode: null,
    count: 1,
    firstSeenAt: event.timestamp,
    lastSeenAt: event.timestamp,
    resolvedAt: null,
    details: {
      eventType: event.eventType,
      sessionId: event.sessionId,
      stage: event.stage,
    },
  };
}

function findRequirementsReviewSchemaInvalidEvent(
  events: readonly ProgressEvent[],
): ProgressEvent | null {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];
    if (isRequirementsReviewSchemaInvalidEvent(event)) return event;
  }

  return null;
}

function isRequirementsReviewSchemaInvalidEvent(event: ProgressEvent): boolean {
  const haystack = [
    event.message,
    readRuntimePayloadString(event, "code"),
    readRuntimePayloadString(event, "errorCode"),
    readRuntimePayloadString(event, "error"),
    readRuntimePayloadString(event, "reason"),
    readRuntimePayloadString(event, "safeMessage"),
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("ru-RU");

  return (
    haystack.includes(
      REQUIREMENTS_REVIEW_SCHEMA_INVALID_CODE.toLocaleLowerCase("ru-RU"),
    ) ||
    (event.stage === "requirements_review" &&
      haystack.includes("schema") &&
      haystack.includes("invalid"))
  );
}

function mergeAnalysisProblemsSummary(
  summary: AnalysisProblemsSummary | null,
  runtimeProblem: AnalysisProblem | null,
): AnalysisProblemsSummary | null {
  if (!runtimeProblem) return summary;
  if (
    summary?.problems.some((problem) => problem.code === runtimeProblem.code)
  ) {
    return summary;
  }

  const problems = [...(summary?.problems ?? []), runtimeProblem];

  return {
    generatedAt: summary?.generatedAt ?? runtimeProblem.lastSeenAt,
    total: (summary?.total ?? 0) + 1,
    criticalCount: summary?.criticalCount ?? 0,
    warningCount: (summary?.warningCount ?? 0) + 1,
    problems,
  };
}

function renderWorkflowRuntimeActionMarker(
  status: WorkflowRuntimeActionStatus,
): ReactNode {
  if (status === "running") {
    return <span className="analysis-create-workflow__runtime-action-loader" />;
  }

  if (status === "completed") {
    return <Icon data={CircleCheck} size={14} />;
  }

  if (status === "failed" || status === "cancelled") {
    return <Icon data={Xmark} size={13} />;
  }

  if (status === "warning") {
    return "!";
  }

  return "";
}

function resolveWorkflowRuntimeActionStatus(
  item: WorkflowRuntimeActionItem,
  event: ProgressEvent,
  index: number,
  total: number,
): WorkflowRuntimeActionStatus {
  if (event.status === "completed") return "completed";
  if (event.status === "failed") return "failed";
  if (event.status === "warning") return "warning";
  if (event.status === "cancelled") return "cancelled";

  if (item.status && item.status !== "pending") {
    return item.status;
  }

  if (event.status === "started") {
    return index === Math.max(total - 1, 0) ? "running" : "completed";
  }

  return item.status ?? "pending";
}

function resolveWorkflowRuntimeActionItems(
  event: ProgressEvent,
): readonly WorkflowRuntimeActionItem[] {
  const rawActionItems = event.payload?.actionItems;
  const parsedActionItems = Array.isArray(rawActionItems)
    ? rawActionItems.map(readWorkflowRuntimeActionItem).filter(isWorkflowRuntimeActionItem)
    : [];

  if (parsedActionItems.length > 0) {
    return parsedActionItems;
  }

  const decisionItems = deriveWorkflowRuntimeDecisionActionItems(event);
  if (decisionItems.length > 0) {
    return decisionItems;
  }

  return [deriveWorkflowRuntimeFallbackActionItem(event)];
}

function deriveWorkflowRuntimeDecisionActionItems(
  event: ProgressEvent,
): readonly WorkflowRuntimeActionItem[] {
  const payload = event.payload;
  if (!payload) return [];

  const title = readWorkflowRuntimeString(payload.agentDecisionTitle);
  const summary = readWorkflowRuntimeString(payload.agentDecisionSummary);
  const question = readWorkflowRuntimeString(payload.agentDecisionOpenQuestion);
  const risk = readWorkflowRuntimeString(payload.agentDecisionRiskFocus);

  if (!title && !summary && !question && !risk) return [];

  const items: Array<WorkflowRuntimeActionItem | null> = [
    title
      ? {
          title: "Уточнила фокус",
          detail: cleanWorkflowRuntimeActionCopy(title),
          status: "completed",
          kind: "agent",
        }
      : null,
    summary
      ? {
          title: "Сверила следующий шаг с контекстом",
          detail: cleanWorkflowRuntimeActionCopy(summary),
          status: event.status === "started" ? "running" : "completed",
          kind: "agent",
        }
      : null,
    question
      ? {
          title: "Вопрос для проверки",
          detail: cleanWorkflowRuntimeActionCopy(question),
          status: "pending",
          kind: "question",
        }
      : null,
    risk
      ? {
          title: "Риск, который нужно удержать в анализе",
          detail: cleanWorkflowRuntimeActionCopy(risk),
          status: "pending",
          kind: "risk",
        }
      : null,
  ];

  return items.filter(isWorkflowRuntimeActionItem);
}

function readWorkflowRuntimeActionItem(value: unknown): WorkflowRuntimeActionItem | null {
  if (!isWorkflowRuntimeRecord(value)) return null;

  const title = readWorkflowRuntimeString(value.title);
  if (!title) return null;

  return {
    title: cleanWorkflowRuntimeActionCopy(title) ?? title,
    detail: cleanWorkflowRuntimeActionCopy(readWorkflowRuntimeString(value.detail)),
    status: readWorkflowRuntimeActionStatus(value.status),
    kind: readWorkflowRuntimeString(value.kind),
  };
}

function deriveWorkflowRuntimeFallbackActionItem(
  event: ProgressEvent,
): WorkflowRuntimeActionItem {
  return {
    title:
      cleanWorkflowRuntimeActionCopy(resolveWorkflowRuntimeFallbackTitle(event)) ??
      "Событие анализа",
    detail: resolveWorkflowRuntimeFallbackDetail(event),
    status: mapProgressStatusToWorkflowRuntimeActionStatus(event.status),
    kind: event.eventType,
  };
}

function resolveWorkflowRuntimeFallbackTitle(event: ProgressEvent): string {
  const eventLabel = cleanWorkflowRuntimeActionCopy(
    readWorkflowRuntimeString(event.payload?.eventLabel),
  );
  if (eventLabel) return eventLabel;

  const cleanedMessage = cleanWorkflowRuntimeActionCopy(event.message);

  if (cleanedMessage && !/^analysis agent/i.test(cleanedMessage)) {
    return cleanedMessage;
  }

  if (event.eventType === "agent_step_started") return "Запущен шаг агента";
  if (event.eventType === "agent_step_completed") return "Шаг агента завершён";
  if (event.eventType === "agent_run_started") return "Агент начал анализ";
  if (event.eventType === "agent_run_completed") return "Агент завершил анализ";
  if (event.eventType === "source_read_started") return "Источник открыт для чтения";
  if (event.eventType === "source_read_completed") return "Источник добавлен в контекст";
  if (event.eventType === "stage_started") return "Этап запущен";
  if (event.eventType === "stage_completed") return "Этап завершён";
  if (event.eventType === "warning") return "Есть предупреждение";
  if (event.eventType === "session_failed") return "Сессия завершилась ошибкой";
  if (event.eventType === "session_cancelled") return "Сессия отменена";
  if (event.eventType === "session_completed") return "Сессия завершена";

  return cleanedMessage || "Событие анализа";
}

function resolveWorkflowRuntimeFallbackDetail(event: ProgressEvent): string | null {
  const values = [
    readWorkflowRuntimeString(event.payload?.toolName),
    readWorkflowRuntimeString(event.payload?.taskKey) ??
      readWorkflowRuntimeString(event.payload?.trackerKey),
    readWorkflowRuntimeString(event.payload?.sourceId),
    readWorkflowRuntimeString(event.payload?.rootKey),
  ]
    .map(cleanWorkflowRuntimeActionCopy)
    .filter((value): value is string => Boolean(value));

  return values.length > 0 ? values.join(" · ") : null;
}

function readWorkflowRuntimeActionStatus(
  value: unknown,
): WorkflowRuntimeActionStatus | null {
  if (typeof value !== "string") return null;
  if (
    value === "pending" ||
    value === "running" ||
    value === "completed" ||
    value === "warning" ||
    value === "failed" ||
    value === "cancelled"
  ) {
    return value;
  }

  return null;
}

function mapProgressStatusToWorkflowRuntimeActionStatus(
  status: ProgressEvent["status"],
): WorkflowRuntimeActionStatus {
  if (status === "started") return "running";
  if (status === "info") return "pending";

  return status;
}

function readWorkflowRuntimeString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function cleanWorkflowRuntimeActionCopy(value: string | null): string | null {
  if (!value) return null;

  const stripped = value
    .replace(/\\r\\n|\\n|\\r/g, "\n")
    .replace(/\r\n|\r/g, "\n")
    .replace(/^SOVA\s*[:—-]?\s*/i, "")
    .replace(/^Сова\s*[:—-]?\s*/i, "")
    .replace(/\bSOVA\s+(?=(свер|провер|уточ|сохран|выбра|откры|чит|готов|заверш))/gi, "")
    .trim();

  const cleaned = isWorkflowRuntimeMarkdownLikeCopy(stripped)
    ? normalizeWorkflowRuntimeMarkdownCopy(stripped)
    : stripped.replace(/\s+/g, " ").trim();

  return cleaned || null;
}

function normalizeWorkflowRuntimeMarkdownCopy(value: string): string {
  return value
    .replace(/\\r\\n|\\n|\\r/g, "\n")
    .replace(/\r\n|\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function isWorkflowRuntimeMarkdownLikeCopy(value: string): boolean {
  const normalized = normalizeWorkflowRuntimeMarkdownCopy(value);

  return (
    /(^|\n)\s{0,3}#{1,6}\s+/.test(normalized) ||
    /(^|\n)\s*[-*•]\s+/.test(normalized) ||
    /(^|\n)\s*\d+[.)]\s+/.test(normalized) ||
    /(^|\n)\s*>\s?/.test(normalized) ||
    /(^|\n)```/.test(normalized) ||
    /\*\*[^*]+\*\*/.test(normalized) ||
    /`[^`]+`/.test(normalized) ||
    /\[[^\]]+\]\(https?:\/\//i.test(normalized) ||
    /(^|\n)\s*\|?[^|\n]+\|[^|\n]+/.test(normalized)
  );
}

function isWorkflowRuntimeRecord(
  value: unknown,
): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isWorkflowRuntimeActionItem(
  value: WorkflowRuntimeActionItem | null,
): value is WorkflowRuntimeActionItem {
  return value !== null;
}

function resolveRuntimeTrackerKey(
  session: ReturnType<typeof useAnalysisWorkflowRuntime>["session"],
): string | null {
  const reference = session?.request.trackerReferences[0]?.reference;
  if (!reference) return null;

  return reference.replace(/^tracker:/i, "").trim().toUpperCase() || null;
}

function ignoreWorkflowRuntimeAction(): void {
  return undefined;
}

function resolveWikiPublicationUrl(
  result: AnalysisResultArtifact | null,
): string | null {
  const rootUrl = result?.documentation?.wikiPublication.url;
  if (rootUrl) return rootUrl;

  for (const scope of result?.scopes ?? []) {
    const scopeUrl = scope.documentation?.wikiPublication.url;
    if (scopeUrl) return scopeUrl;
  }

  return null;
}

function shouldShowAiProviderReadiness(
  readiness: AiProviderReadinessSnapshot | null,
): boolean {
  if (!readiness || readiness.ok) return false;
  if (readiness.status === "unknown" || readiness.status === "disabled") {
    return false;
  }

  return readiness.status === "waiting" || readiness.status === "blocked";
}

function formatAiProviderReadinessTitle(
  readiness: AiProviderReadinessSnapshot,
): string {
  if (readiness.status === "blocked") {
    return "AI-провайдер блокирует запуск";
  }

  return "AI-провайдер временно недоступен";
}

function formatAiProviderReadinessMessage(
  readiness: AiProviderReadinessSnapshot,
): string {
  if (readiness.status === "blocked") {
    return "SOVA не начнёт анализ, пока доступ к внешнему AI-провайдеру не будет восстановлен.";
  }

  return "SOVA ждёт доступность внешнего AI-провайдера. Анализ продолжится автоматически после следующей успешной проверки.";
}

function formatProblemsButtonLabel(count: number): string {
  const plural =
    count % 10 === 1 && count % 100 !== 11
      ? "проблема"
      : count % 10 >= 2 &&
          count % 10 <= 4 &&
          (count % 100 < 12 || count % 100 > 14)
        ? "проблемы"
        : "проблем";

  return `${count} ${plural}`;
}

function formatProblemTime(timestamp: string): string {
  const time = formatRuntimeEventTime(timestamp);
  return time ? `обновлено ${time}` : "время неизвестно";
}

function formatRuntimeEventTime(timestamp: string): string {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function resolveWorkflowNodeIcon(kind: AnalysisPipelineDraftNode["kind"]) {
  switch (kind) {
    case "comment":
      return Comment;
    case "attachment":
      return Files;
    case "image":
      return CopyPicture;
    case "history":
      return Clock;
    case "context":
      return ListCheck;
    case "browser":
      return Eye;
    case "agent":
      return FaceRobot;
    case "artifact":
      return FileText;
    case "publication":
      return BookOpen;
    case "ready":
      return CircleCheck;
    default:
      return GraphNode;
  }
}

function clampWorkflowZoom(value: number): number {
  return Math.min(Math.max(value, MIN_WORKFLOW_ZOOM), MAX_WORKFLOW_ZOOM);
}

function resolveWorkflowBounds(
  nodes: readonly AnalysisPipelineDraftNode[],
): WorkflowBounds {
  if (nodes.length === 0) {
    return {
      width: MIN_CANVAS_WIDTH,
      height: MIN_CANVAS_HEIGHT,
      offsetX: 0,
      offsetY: 0,
      centerX: MIN_CANVAS_WIDTH / 2,
      centerY: MIN_CANVAS_HEIGHT / 2,
    };
  }

  const minX = nodes.reduce((value, node) => Math.min(value, node.x), Infinity);
  const minY = nodes.reduce((value, node) => Math.min(value, node.y), Infinity);
  const maxX = nodes.reduce(
    (value, node) => Math.max(value, node.x + NODE_WIDTH),
    -Infinity,
  );
  const maxY = nodes.reduce(
    (value, node) => Math.max(value, node.y + NODE_HEIGHT),
    -Infinity,
  );
  const contentWidth = maxX - minX;
  const contentHeight = maxY - minY;
  const width = Math.max(MIN_CANVAS_WIDTH, contentWidth + CANVAS_PADDING * 2);
  const height = Math.max(MIN_CANVAS_HEIGHT, contentHeight + CANVAS_PADDING * 2);
  const offsetX = (width - contentWidth) / 2 - minX;
  const offsetY = (height - contentHeight) / 2 - minY;

  return {
    width,
    height,
    offsetX,
    offsetY,
    centerX: offsetX + minX + contentWidth / 2,
    centerY: offsetY + minY + contentHeight / 2,
  };
}

function autoscrollCanvasWhileDragging(
  event: ReactPointerEvent<HTMLElement>,
  viewport: HTMLDivElement | null,
): void {
  if (!viewport) return;

  const rect = viewport.getBoundingClientRect();
  const deltaX =
    event.clientX < rect.left + DRAG_AUTOSCROLL_EDGE_PX
      ? -DRAG_AUTOSCROLL_STEP_PX
      : event.clientX > rect.right - DRAG_AUTOSCROLL_EDGE_PX
        ? DRAG_AUTOSCROLL_STEP_PX
        : 0;
  const deltaY =
    event.clientY < rect.top + DRAG_AUTOSCROLL_EDGE_PX
      ? -DRAG_AUTOSCROLL_STEP_PX
      : event.clientY > rect.bottom - DRAG_AUTOSCROLL_EDGE_PX
        ? DRAG_AUTOSCROLL_STEP_PX
        : 0;

  if (deltaX !== 0 || deltaY !== 0) {
    viewport.scrollBy({left: deltaX, top: deltaY});
  }
}

function WorkflowHintCard() {
  return (
    <aside className="analysis-create-workflow__hint-card">
      <Text as="span" variant="subheader-2">
        Как начать работать с агентом SOVA
      </Text>
      <div className="analysis-create-workflow__hint-item">
        <span className="analysis-create-workflow__hint-icon" aria-hidden="true">
          <Icon data={FileText} size={18} />
        </span>
        <Text as="span" variant="body-1">
          Добавьте задачи
        </Text>
      </div>
      <div className="analysis-create-workflow__hint-item">
        <span className="analysis-create-workflow__hint-icon" aria-hidden="true">
          <Icon data={Sliders} size={18} />
        </span>
        <Text as="span" variant="body-1">
          Настройте конфигурацию пайплайна
        </Text>
      </div>
      <div className="analysis-create-workflow__hint-item">
        <span className="analysis-create-workflow__hint-icon" aria-hidden="true">
          <Icon data={PlayFill} size={18} />
        </span>
        <Text as="span" variant="body-1">
          Запустите рабочий процесс
        </Text>
      </div>
    </aside>
  );
}

function WorkflowDrawer({
  open,
  title,
  children,
  onClose,
}: Readonly<{
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}>) {
  return (
    <aside
      aria-hidden={!open}
      className={
        open
          ? "analysis-create-workflow__drawer analysis-create-workflow__drawer--open"
          : "analysis-create-workflow__drawer"
      }
    >
      <header className="analysis-create-workflow__drawer-header">
        <Text as="h2" variant="subheader-2">
          {title}
        </Text>
        <Button view="flat" size="m" aria-label="Закрыть панель" onClick={onClose}>
          <Icon data={Xmark} size={18} />
        </Button>
      </header>
      <div className="analysis-create-workflow__drawer-content">{children}</div>
    </aside>
  );
}

function TaskDrawerContent({
  props,
  onSave,
}: Readonly<{props: CreateAnalysisFormProps; onSave: () => void}>) {
  return (
    <div className="analysis-create-workflow__drawer-stack">
      <section className="analysis-create-workflow__drawer-section">
        <Text as="span" variant="body-2" className="analysis-create-workflow__drawer-label">
          Задача или проект
        </Text>
        <TextArea
          size="l"
          minRows={4}
          maxRows={7}
          value={props.trackerDraft}
          placeholder="Например: SOVA-1 или project:demo"
          onUpdate={props.onTrackerDraftChange}
        />
        <Button
          size="l"
          view="normal"
          className="analysis-create-workflow__brand-button"
          onClick={props.onAddTrackerReferences}
        >
          Добавить задачу
        </Button>
      </section>

      <section className="analysis-create-workflow__drawer-section">
        <Text as="span" variant="body-2" className="analysis-create-workflow__drawer-label">
          Исходные задачи
        </Text>
        <TrackerReferences
          items={props.trackerReferences}
          documentationBindings={props.documentationBindings}
          onRemove={props.onRemoveTrackerReference}
          onRemoveDocumentationBinding={props.onRemoveDocumentationBinding}
        />
        {props.trackerReferences.length === 0 ? (
          <Text as="span" variant="caption-2" color="secondary">
            Пока нет выбранных задач. После добавления SOVA перестроит граф.
          </Text>
        ) : null}
      </section>

      <CreateAnalysisDocumentationSources
        isDocumentationEditorExpanded={props.isDocumentationEditorExpanded}
        documentationDraft={props.documentationDraft}
        onDocumentationEditorToggle={props.onDocumentationEditorToggle}
        onDocumentationDraftChange={props.onDocumentationDraftChange}
        onAddDocumentationDraft={props.onAddDocumentationDraft}
      />

      <div className="analysis-create-workflow__drawer-footer">
        <Button
          size="l"
          view="normal"
          className="analysis-create-workflow__brand-button"
          onClick={onSave}
        >
          Сохранить
        </Button>
      </div>
    </div>
  );
}

function ConfigurationDrawerContent({
  props,
  onSave,
}: Readonly<{props: CreateAnalysisFormProps; onSave: () => void}>) {
  return (
    <div className="analysis-create-workflow__drawer-stack">
      <CreateAnalysisRequirementsPanel
        mode={props.mode}
        templates={props.templates}
        selectedTemplateCode={props.selectedTemplateCode}
        isTemplatesLoading={props.isTemplatesLoading}
        templatesErrorMessage={props.templatesErrorMessage}
        populateTrackerTask={props.populateTrackerTask}
        publishTestCasesToTms={props.publishTestCasesToTms}
        wikiDocumentation={props.wikiDocumentation}
        isWikiTitleSuggestionPending={props.isWikiTitleSuggestionPending}
        canSuggestWikiTitle={props.canSuggestWikiTitle}
        onModeChange={props.onModeChange}
        onTemplateSelect={props.onTemplateSelect}
        onTemplatesRetry={props.onTemplatesRetry}
        onPopulateTrackerTaskChange={props.onPopulateTrackerTaskChange}
        onPublishTestCasesToTmsChange={props.onPublishTestCasesToTmsChange}
        onWikiDocumentationChange={props.onWikiDocumentationChange}
        onSuggestWikiDocumentationTitle={props.onSuggestWikiDocumentationTitle}
      />

      <CreateAnalysisLanguagePanel
        language={props.language}
        taskScopeMode={props.taskScopeMode}
        onLanguageChange={props.onLanguageChange}
        onTaskScopeModeChange={props.onTaskScopeModeChange}
      />

      <div className="analysis-create-workflow__drawer-footer">
        <Button
          size="l"
          view="normal"
          className="analysis-create-workflow__brand-button"
          onClick={onSave}
        >
          Сохранить конфигурацию
        </Button>
      </div>
    </div>
  );
}

function PreparingOverlay({text}: Readonly<{text: string}>) {
  return (
    <div className="analysis-create-workflow__preparing" role="status">
      <img src={sovaLogo} alt="" className="analysis-create-workflow__preparing-logo" />
      <Loader size="m" className="analysis-create-workflow__preparing-loader" />
      <Text as="span" variant="body-2">
        {text}
      </Text>
    </div>
  );
}

function usePipelineTaskFingerprint(props: CreateAnalysisFormProps): string {
  return useMemo(
    () =>
      JSON.stringify({
        trackerReferences: props.trackerReferences,
        documentationBindings: props.documentationBindings.map((binding) => ({
          documentationUrl: binding.documentationUrl,
          trackerReference: binding.trackerReference,
        })),
      }),
    [props.documentationBindings, props.trackerReferences],
  );
}

function usePipelineConfigurationFingerprint(props: CreateAnalysisFormProps): string {
  return useMemo(
    () =>
      JSON.stringify({
        mode: props.mode,
        modelSelection: props.modelSelection,
        language: props.language,
        selectedTemplateCode: props.selectedTemplateCode,
        populateTrackerTask: props.populateTrackerTask,
        publishTestCasesToTms: props.publishTestCasesToTms,
        wikiDocumentation: props.wikiDocumentation,
      }),
    [
      props.documentationBindings,
      props.language,
      props.mode,
      props.modelSelection,
      props.populateTrackerTask,
      props.publishTestCasesToTms,
      props.selectedTemplateCode,
      props.trackerReferences,
      props.wikiDocumentation,
    ],
  );
}

function createPipelineId(): string {
  return `SOVA-AGENT-${String(Math.floor(Date.now() / 1000) % 10000).padStart(4, "0")}`;
}
