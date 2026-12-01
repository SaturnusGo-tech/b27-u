   import {ReviewDashboardSourceHelp} from "@/modules/requirements-review/ui/items/review-dashboard-source-help";
   import {REVIEW_DASHBOARD_OVERVIEW_COPY} from "@/modules/requirements-review/ui/blocks/review-dashboard-overview";
   
   import type {ReviewDashboardSourceSummaryProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Review Dashboard Source Summary` в составе экрана review требований.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function ReviewDashboardSourceSummary(
     props: ReviewDashboardSourceSummaryProps,
   ) {
     return (
       <div className="review-dashboard-overview__sources">
         <div className="review-dashboard-overview__source-meta">
           <strong>{props.sources.primarySourcesCount}</strong>
   
           <span className="review-dashboard-overview__source-label-row">
             <span className="review-dashboard-overview__source-label">
               {REVIEW_DASHBOARD_OVERVIEW_COPY.sourcePrimaryLabel}
             </span>
   
             <ReviewDashboardSourceHelp
               ariaLabel={
                 REVIEW_DASHBOARD_OVERVIEW_COPY.sourcePrimaryHelpAriaLabel
               }
               title={REVIEW_DASHBOARD_OVERVIEW_COPY.sourcePrimaryHelpTitle}
               description={
                 REVIEW_DASHBOARD_OVERVIEW_COPY.sourcePrimaryHelpDescription
               }
               references={props.sources.primarySources}
             />
           </span>
         </div>
   
         <div className="review-dashboard-overview__source-meta">
           <strong>{props.sources.usedSourcesCount}</strong>
   
           <span className="review-dashboard-overview__source-label-row">
             <span className="review-dashboard-overview__source-label">
               {REVIEW_DASHBOARD_OVERVIEW_COPY.sourceUsedLabel}
             </span>
   
             <ReviewDashboardSourceHelp
               ariaLabel={REVIEW_DASHBOARD_OVERVIEW_COPY.sourceUsedHelpAriaLabel}
               title={REVIEW_DASHBOARD_OVERVIEW_COPY.sourceUsedHelpTitle}
               description={REVIEW_DASHBOARD_OVERVIEW_COPY.sourceUsedHelpDescription}
               references={props.sources.usedSources}
             />
           </span>
         </div>
       </div>
     );
   }