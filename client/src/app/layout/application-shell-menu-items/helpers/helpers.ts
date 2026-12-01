import {ListTimeline, Plus} from "@gravity-ui/icons";
import type {AsideHeaderProps} from "@gravity-ui/navigation";
import {createElement, type SVGProps} from "react";
import {
  BookOpenText,
  LibraryBig,
  type LucideIcon,
} from "lucide-react";

import {
  createAnalysisHistoryPath,
  createDocumentationLibraryPath,
  createKnowledgeBasePath,
} from "@/app/layout/application-shell-helpers";
import type {CreateApplicationShellMenuItemsParams} from "../types/types";

type NavigationIconProps = SVGProps<SVGSVGElement>;
type AsideHeaderMenuItem = NonNullable<AsideHeaderProps["menuItems"]>[number] & {
  afterMoreButton?: boolean;
  className?: string;
};
type AsideHeaderMenuItems = AsideHeaderMenuItem[];

const STATIC_NAVIGATION_ITEM_CLASS_NAME = "sova-shell__navigation-item";
const DocumentationIcon = createLucideNavigationIcon(BookOpenText);
const KnowledgeBaseIcon = createLucideNavigationIcon(LibraryBig);

/**
 * Формирует `Application Shell Menu Items` для повторного использования внутри глобального application shell.
 * Выносит повторяемое преобразование из компонентов и сервисов в отдельную чистую точку.
 */
export function createApplicationShellMenuItems({
  isCreatePage,
  hasActiveAnalysis,
  location,
  navigate,
  labels,
}: CreateApplicationShellMenuItemsParams): AsideHeaderMenuItems {
  const createAnalysisAction = createNewAnalysisAction(navigate, labels);
  const analysisHistoryItem = createAnalysisHistoryItem(
    location,
    navigate,
    hasActiveAnalysis,
    labels,
  );
  const staticItems = createStaticNavigationItems(location, navigate, labels);

  if (isCreatePage) {
    return [analysisHistoryItem, ...staticItems];
  }

  return [analysisHistoryItem, ...staticItems, createAnalysisAction];
}

function createAnalysisHistoryItem(
  location: string,
  navigate: CreateApplicationShellMenuItemsParams["navigate"],
  hasActiveAnalysis: boolean,
  labels: CreateApplicationShellMenuItemsParams["labels"],
): AsideHeaderMenuItem {
  const analysisHistoryPath = createAnalysisHistoryPath();
  const shouldShowActiveBadge =
    hasActiveAnalysis && location !== analysisHistoryPath;

  return {
    id: "analysis-history",
    title: labels.analysisHistory,
    tooltipText: labels.analysisHistoryTooltip,
    icon: ListTimeline,
    current: location === analysisHistoryPath,
    className: shouldShowActiveBadge
      ? "sova-shell__navigation-item sova-shell__analysis-history-item sova-shell__analysis-history-item--active"
      : "sova-shell__navigation-item sova-shell__analysis-history-item",
    onItemClick: () => navigate(analysisHistoryPath),
  };
}

function createStaticNavigationItems(
  location: string,
  navigate: CreateApplicationShellMenuItemsParams["navigate"],
  labels: CreateApplicationShellMenuItemsParams["labels"],
): AsideHeaderMenuItems {
  return [
    createStaticNavigationItem({
      id: "documentation",
      title: labels.documentation,
      tooltipText: labels.documentationTooltip,
      icon: DocumentationIcon,
      path: createDocumentationLibraryPath(),
      location,
      navigate,
    }),
    createStaticNavigationItem({
      id: "knowledge-base",
      title: labels.knowledgeBase,
      tooltipText: labels.knowledgeBaseTooltip,
      icon: KnowledgeBaseIcon,
      path: createKnowledgeBasePath(),
      location,
      navigate,
    }),
  ];
}

function createStaticNavigationItem(params: {
  id: string;
  title: string;
  tooltipText: string;
  icon: (props: NavigationIconProps) => ReturnType<typeof createElement>;
  path: string;
  location: string;
  navigate: CreateApplicationShellMenuItemsParams["navigate"];
}): AsideHeaderMenuItem {
  return {
    id: params.id,
    title: params.title,
    tooltipText: params.tooltipText,
    icon: params.icon,
    pinned: true,
    current: params.location === params.path,
    className: `${STATIC_NAVIGATION_ITEM_CLASS_NAME} sova-shell__static-navigation-item--${params.id}`,
    onItemClick: () => params.navigate(params.path),
  };
}

function createNewAnalysisAction(
  navigate: CreateApplicationShellMenuItemsParams["navigate"],
  labels: CreateApplicationShellMenuItemsParams["labels"],
): AsideHeaderMenuItem {
  return {
    id: "create-analysis",
    title: labels.newAnalysis,
    tooltipText: labels.newAnalysis,
    icon: Plus,
    type: "action",
    afterMoreButton: true,
    pinned: true,
    className: "sova-shell__navigation-item sova-shell__create-analysis-action",
    onItemClick: () => navigate("/"),
  };
}

function createLucideNavigationIcon(icon: LucideIcon) {
  return function NavigationLucideIcon(props: NavigationIconProps) {
    return createElement(icon, {
      ...props,
      absoluteStrokeWidth: true,
      strokeWidth: 2,
    });
  };
}
