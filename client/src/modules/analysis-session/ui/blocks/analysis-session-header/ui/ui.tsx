   import {ClipboardButton, HelpMark, Label, Text} from "@gravity-ui/uikit";

   import "@/modules/analysis-session/styles/analysis-session-header/analysis-session-header.css";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
   import {ANALYSIS_SESSION_HEADER_COPY} from "../constants/constants";
   import type {AnalysisSessionHeaderProps} from "../types/types";

   const TRACKER_BRAND_ASSET = resolveDocumentationSourceBrandAsset("tracker");
   
   /**
    * Рендерит UI-блок `Analysis Session Header` в составе экрана хода анализа и live-прогресса.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function AnalysisSessionHeader(props: AnalysisSessionHeaderProps) {
     const scope = props.primaryScope;

     return (
       <header className="analysis-session-header">
         {scope ? (
           <a
             href={resolveTrackerUrl(scope.trackerKey, scope.trackerReference)}
             target="_blank"
             rel="noopener noreferrer"
             className="analysis-session-header__task-link"
             aria-label={`${ANALYSIS_SESSION_HEADER_COPY.trackerLinkAriaLabelPrefix} ${scope.trackerKey}`}
           >
             {TRACKER_BRAND_ASSET ? (
               <img
                 src={TRACKER_BRAND_ASSET}
                 alt=""
                 className="analysis-session-header__tracker-logo"
               />
             ) : null}
   
             <span className="analysis-session-header__task-copy">
               <span className="analysis-session-header__task-title-row">
                 <Text
                   as="h1"
                   variant="display-1"
                   className="analysis-session-header__task-key"
                 >
                   {scope.trackerKey}
                 </Text>

                 <Label
                   theme={resolveStatusTheme(scope.status)}
                   size="s"
                   className="analysis-session-header__status"
                 >
                   {resolveStatusLabel(scope.status)}
                 </Label>
               </span>

               {resolveTaskSubtitle(scope) ? (
                 <Text
                   as="span"
                   variant="body-1"
                   color="secondary"
                   className="analysis-session-header__task-subtitle"
                 >
                   {resolveTaskSubtitle(scope)}
                 </Text>
               ) : null}
             </span>

             <span
               aria-hidden="true"
               className="analysis-session-header__task-chevron"
             />
           </a>
         ) : (
           <div className="analysis-session-header__placeholder">
             <Text
               as="h1"
               variant="display-1"
               className="analysis-session-header__task-key"
             >
               {ANALYSIS_SESSION_HEADER_COPY.pendingTitle}
             </Text>
           </div>
         )}

         <div className="analysis-session-header__meta">
             <HelpMark
               iconSize="m"
               className="analysis-session-header__help-mark"
               popoverProps={{
                 placement: "top",
                 offset: 8,
               }}
             >
               <div className="analysis-session-header__help-content">
                 <div className="analysis-session-header__session-id-row">
                   <Text as="span" variant="caption-2" color="secondary">
                     {ANALYSIS_SESSION_HEADER_COPY.sessionIdLabel}
                   </Text>
   
                   <Text
                     as="span"
                     variant="caption-2"
                     color="secondary"
                     className="analysis-session-header__session-id-value"
                   >
                     {props.sessionId}
                   </Text>
   
                   <ClipboardButton
                     size="s"
                     view="flat"
                     text={props.sessionId}
                     tooltipInitialText={
                       ANALYSIS_SESSION_HEADER_COPY.copySessionIdTooltip
                     }
                     tooltipSuccessText={
                       ANALYSIS_SESSION_HEADER_COPY.copiedSessionIdTooltip
                     }
                     className="analysis-session-header__session-id-copy"
                   />
                 </div>
               </div>
             </HelpMark>
         </div>
       </header>
     );
   }

   function resolveTrackerUrl(trackerKey: string, trackerReference: string): string {
     const trimmedReference = trackerReference.trim();
     if (/^https?:\/\//i.test(trimmedReference)) {
       return sanitizeExternalHref(trimmedReference) ??
         `/api/workspace/issues/${encodeURIComponent(trackerKey)}`;
     }

     return `/api/workspace/issues/${encodeURIComponent(trackerKey)}`;
   }

   function resolveTaskSubtitle(
     scope: NonNullable<AnalysisSessionHeaderProps["primaryScope"]>,
   ): string | null {
     if (scope.trackerTitle?.trim()) {
       return scope.trackerTitle.trim();
     }

     const normalizedKey = scope.trackerKey.trim().toLowerCase();
     const normalizedReference = scope.trackerReference.trim();
     if (!normalizedReference) return ANALYSIS_SESSION_HEADER_COPY.pendingSubtitle;
     if (normalizedReference.toLowerCase() === normalizedKey) {
       return ANALYSIS_SESSION_HEADER_COPY.pendingSubtitle;
     }

     try {
       const url = new URL(normalizedReference);
       const tail = url.pathname.replace(/\/+$/, "").split("/").pop();
       if (tail?.toLowerCase() === normalizedKey) {
         return ANALYSIS_SESSION_HEADER_COPY.pendingSubtitle;
       }
     } catch {
       return normalizedReference;
     }

     return ANALYSIS_SESSION_HEADER_COPY.pendingSubtitle;
   }

   function resolveStatusLabel(
     status: NonNullable<AnalysisSessionHeaderProps["primaryScope"]>["status"],
   ): string {
     if (status === "completed") return ANALYSIS_SESSION_HEADER_COPY.completedLabel;
     if (status === "failed") return ANALYSIS_SESSION_HEADER_COPY.failedLabel;
     if (status === "cancelled") return ANALYSIS_SESSION_HEADER_COPY.cancelledLabel;
     if (status === "running") return ANALYSIS_SESSION_HEADER_COPY.runningLabel;
     return ANALYSIS_SESSION_HEADER_COPY.pendingLabel;
   }

   function resolveStatusTheme(
     status: NonNullable<AnalysisSessionHeaderProps["primaryScope"]>["status"],
   ): "normal" | "info" | "success" | "danger" | "warning" {
     if (status === "completed") return "success";
     if (status === "failed") return "danger";
     if (status === "cancelled") return "warning";
     if (status === "running") return "info";
     return "normal";
   }
