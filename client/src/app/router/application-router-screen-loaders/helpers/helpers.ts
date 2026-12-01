import {lazy} from "react";

export const CreateAnalysisScreen = lazy(async () => {
  const module = await import(
    "@/modules/analysis-create/controller/create-analysis-screen"
  );

  return {default: module.CreateAnalysisScreen};
});

export const AnalysisHistoryScreen = lazy(async () => {
  const module = await import(
    "@/modules/analysis-history/controller/analysis-history-screen"
  );

  return {default: module.AnalysisHistoryScreen};
});

export const RequirementsReviewScreen = lazy(async () => {
  const module = await import(
    "@/modules/requirements-review/controller/requirements-review-screen"
  );

  return {default: module.RequirementsReviewScreen};
});

export const DocumentationLibraryScreen = lazy(async () => {
  const module = await import("@/modules/workspace-guide");

  return {default: module.DocumentationLibraryScreen};
});

export const KnowledgeBaseScreen = lazy(async () => {
  const module = await import("@/modules/workspace-guide");

  return {default: module.KnowledgeBaseScreen};
});
