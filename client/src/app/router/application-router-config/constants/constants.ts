export const APPLICATION_ROUTER_PATHS = {
  createAnalysis: "/",
  analysisHistory: "/history",
  documentationLibrary: "/documentation",
  testCasesLibrary: "/test-cases",
  knowledgeBase: "/knowledge-base",
  analysisSession: "/analysis/:sessionId",
  requirementsReview: "/analysis/:sessionId/review",
  testCases: "/analysis/:sessionId/test-cases",
} as const;

export const APPLICATION_ROUTE_LOADER_LABELS = {
  ariaBusyLabel: "Загрузка раздела",
} as const;
