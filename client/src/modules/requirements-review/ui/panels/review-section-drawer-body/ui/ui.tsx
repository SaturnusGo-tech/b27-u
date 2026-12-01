   import {Select, Text} from "@gravity-ui/uikit";

   import {REVIEW_SECTION_SEVERITY_FILTER_OPTIONS} from "@/modules/requirements-review/constants";
   import {REQUIREMENTS_REVIEW_SCREEN_COPY} from "@/modules/requirements-review/constants/requirements-review-screen-copy/requirements-review-screen-copy.constants";
   import {ReviewDrawerFindingList} from "@/modules/requirements-review/ui/items/review-drawer-finding-list";
   import {ReviewDrawerSeverityList} from "@/modules/requirements-review/ui/items/review-drawer-severity-list";
   import {ReviewDrawerSummaryMetrics} from "@/modules/requirements-review/ui/items/review-drawer-summary-metrics";
   
   import type {ReviewSectionDrawerBodyProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Review Section Drawer Body` в составе экрана review требований.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function ReviewSectionDrawerBody(props: ReviewSectionDrawerBodyProps) {
     return (
       <div className="requirements-review-drawer__body">
         <section className="requirements-review-drawer__lead">
           <Text
             as="p"
             variant="body-1"
             color="secondary"
             className="requirements-review-drawer__paragraph"
           >
             {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerLead}
           </Text>
         </section>
   
         <section className="requirements-review-drawer__section requirements-review-drawer__section--summary">
           <Text
             as="h3"
             variant="subheader-1"
             className="requirements-review-drawer__section-title"
           >
             {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerSeverityTitle}
           </Text>
   
           <div className="requirements-review-drawer__summary-card">
             <ReviewDrawerSummaryMetrics severity={props.section.severity} />
             <ReviewDrawerSeverityList severity={props.section.severity} />
           </div>
         </section>
   
         <section className="requirements-review-drawer__section requirements-review-drawer__section--findings">
           <div className="requirements-review-drawer__findings-header">
             <Text
               as="h3"
               variant="subheader-1"
               className="requirements-review-drawer__section-title"
             >
               {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerFindingsTitle}
             </Text>
   
             <span className="requirements-review-drawer__section-count">
               {props.visibleSectionFindings.length} /{" "}
               {props.section.severity.total}
             </span>
           </div>
   
           <div className="requirements-review-drawer__filter-toolbar">
             <div className="requirements-review-drawer__filter-control">
               <span className="requirements-review-drawer__filter-label">
                 {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerFilterLabel}
               </span>
   
               <Select
                 size="l"
                 width="max"
                 pin="round-round"
                 value={[props.sectionSeverityFilter]}
                 options={[...REVIEW_SECTION_SEVERITY_FILTER_OPTIONS]}
                 className="requirements-review-drawer__filter-select requirements-review-drawer__filter-select--severity"
                 popupClassName="requirements-review-drawer__filter-select-popup"
                 onUpdate={props.onUpdateSectionSeverityFilter}
               />
             </div>
           </div>
   
           {props.visibleSectionFindings.length === 0 ? (
             <p className="requirements-review-drawer__empty-section">
               {REQUIREMENTS_REVIEW_SCREEN_COPY.sectionDrawerEmptyMessage}
             </p>
           ) : (
             <section className="requirements-review-drawer__zone-section requirements-review-drawer__zone-section--single">
               <ReviewDrawerFindingList
                 findings={props.visibleSectionFindings}
                 sessionId={props.sessionId}
                 activeScopeId={props.activeScopeId}
                 sectionKey={props.section.key}
                 sourceReferences={props.sourceReferences}
                 feedbackByItemId={props.feedbackByItemId}
                 feedbackErrorByItemId={props.feedbackErrorByItemId}
                 onSubmitReviewItemFeedback={props.onSubmitReviewItemFeedback}
                 isFiltered
               />
             </section>
           )}
         </section>
       </div>
     );
   }
