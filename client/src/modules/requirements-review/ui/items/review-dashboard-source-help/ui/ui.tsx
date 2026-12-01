   import {FileText} from "@gravity-ui/icons";
   import {HelpMark, Icon, Text} from "@gravity-ui/uikit";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   import {REVIEW_DASHBOARD_OVERVIEW_COPY} from "@/modules/requirements-review/ui/blocks/review-dashboard-overview";
   import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
   
   import type {ReviewDashboardSourceHelpProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Review Dashboard Source Help` в составе экрана review требований.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function ReviewDashboardSourceHelp(
     props: ReviewDashboardSourceHelpProps,
   ) {
     return (
       <HelpMark
         aria-label={props.ariaLabel}
         iconSize="s"
         className="review-dashboard-overview__source-help-mark"
         popoverProps={{
           placement: "top",
           hasArrow: true,
           offset: 8,
           className: "review-dashboard-overview__source-help-popover-shell",
         }}
       >
         <div className="review-dashboard-overview__source-help-popover review-dashboard-overview__source-help-popover-surface">
           <Text
             as="span"
             variant="body-2"
             className="review-dashboard-overview__source-help-title"
           >
             {props.title}
           </Text>
   
           <Text
             as="span"
             variant="caption-2"
             color="secondary"
             className="review-dashboard-overview__source-help-description"
           >
             {props.description}
           </Text>
   
           <div className="review-dashboard-overview__source-help-links">
             <Text
               as="span"
               variant="caption-2"
               color="secondary"
               className="review-dashboard-overview__source-help-links-title"
             >
               {REVIEW_DASHBOARD_OVERVIEW_COPY.sourceHelpLinksTitle}
             </Text>
   
             {props.references.length > 0 ? (
               <div className="review-dashboard-overview__source-help-reference-list">
                 {props.references.map((reference) => (
                   <ReviewDashboardSourceReferenceItem
                     key={reference.sourceId}
                     reference={reference}
                   />
                 ))}
               </div>
             ) : (
               <Text
                 as="span"
                 variant="caption-2"
                 color="secondary"
                 className="review-dashboard-overview__source-help-links-empty"
               >
                 {REVIEW_DASHBOARD_OVERVIEW_COPY.sourceHelpLinksEmptyLabel}
               </Text>
             )}
           </div>
         </div>
       </HelpMark>
     );
   }
   
   function ReviewDashboardSourceReferenceItem(
     props: Readonly<{
       reference: ReviewDashboardSourceHelpProps["references"][number];
     }>,
   ) {
     const asset = resolveDocumentationSourceBrandAsset(
       props.reference.sourceKind,
     );
     const safeHref = sanitizeExternalHref(props.reference.href);
   
     const content = (
       <>
         <span
           aria-hidden="true"
           className="review-dashboard-overview__source-help-reference-brand"
         >
           {asset ? (
             <img
               alt=""
               src={asset}
               className="review-dashboard-overview__source-help-reference-logo"
             />
           ) : (
             <Icon
               data={FileText}
               size={24}
               className="review-dashboard-overview__source-help-reference-fallback-icon"
             />
           )}
         </span>
   
         <span className="review-dashboard-overview__source-help-reference-copy">
           <Text
             as="span"
             variant="body-1"
             className="review-dashboard-overview__source-help-reference-label"
           >
             {props.reference.label}
           </Text>
   
           <Text
             as="span"
             variant="caption-2"
             color="secondary"
             className="review-dashboard-overview__source-help-reference-meta"
           >
             {props.reference.href ??
               REVIEW_DASHBOARD_OVERVIEW_COPY.sourceHelpLinkUnavailableLabel}
           </Text>
         </span>
   
         {safeHref ? (
           <span
             aria-hidden="true"
             className="review-dashboard-overview__source-help-reference-chevron"
           />
         ) : null}
       </>
     );
   
     if (!safeHref) {
       return (
         <div className="review-dashboard-overview__source-help-reference-item review-dashboard-overview__source-help-reference-item--static">
           {content}
         </div>
       );
     }
   
     return (
       <a
         href={safeHref}
         target="_blank"
         rel="noopener noreferrer"
         aria-label={`${REVIEW_DASHBOARD_OVERVIEW_COPY.sourceHelpOpenSourceAriaLabelPrefix} ${props.reference.label}`}
         className="review-dashboard-overview__source-help-reference-item review-dashboard-overview__source-help-reference-item--link"
       >
         {content}
       </a>
     );
   }
