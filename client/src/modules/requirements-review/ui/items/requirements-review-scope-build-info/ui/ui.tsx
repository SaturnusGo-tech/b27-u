   import {HelpMark, Text} from "@gravity-ui/uikit";

   import {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY} from "@/modules/requirements-review/ui/blocks/requirements-review-scope-switcher";
   
   import type {RequirementsReviewScopeBuildInfoProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Requirements Review Scope Build Info` в составе экрана review требований.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function RequirementsReviewScopeBuildInfo(
     props: RequirementsReviewScopeBuildInfoProps,
   ) {
     return (
       <HelpMark
         aria-label={REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.buildInfoAriaLabel}
         iconSize="s"
         className="requirements-review-scope-switcher__build-help-mark"
         popoverProps={{
           placement: "top",
           hasArrow: true,
           offset: 8,
           className:
             "requirements-review-scope-switcher__build-help-popover-shell",
         }}
       >
         <div className="requirements-review-scope-switcher__build-help-popover requirements-review-scope-switcher__build-help-popover-surface">
           <Text
             as="span"
             variant="body-2"
             className="requirements-review-scope-switcher__build-help-title"
           >
             {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.buildInfoTitle}
           </Text>
   
           <Text
             as="span"
             variant="caption-2"
             color="secondary"
             className="requirements-review-scope-switcher__build-help-description"
           >
             {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.buildInfoDescription}
           </Text>
   
           <div className="requirements-review-scope-switcher__build-help-meta">
             <Text
               as="span"
               variant="caption-2"
               color="secondary"
               className="requirements-review-scope-switcher__build-help-meta-label"
             >
               {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.buildInfoModeLabel}
             </Text>
   
             <Text
               as="span"
               variant="body-1"
               className="requirements-review-scope-switcher__build-help-meta-value"
             >
               {props.reviewModeLabel}
             </Text>
           </div>
   
           <div className="requirements-review-scope-switcher__build-help-meta">
             <Text
               as="span"
               variant="caption-2"
               color="secondary"
               className="requirements-review-scope-switcher__build-help-meta-label"
             >
               {REQUIREMENTS_REVIEW_SCOPE_SWITCHER_COPY.buildInfoTemplateLabel}
             </Text>
   
             <Text
               as="span"
               variant="body-1"
               className="requirements-review-scope-switcher__build-help-meta-value"
             >
               {props.selectedTemplateTitle}
             </Text>
           </div>
         </div>
       </HelpMark>
     );
   }
