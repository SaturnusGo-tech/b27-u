   import {CrownDiamond, FileText, Xmark} from "@gravity-ui/icons";
   import {Button, Icon, Label, Popover, Text} from "@gravity-ui/uikit";
   
   import {resolveDocumentationMeta} from "@/modules/analysis-create/ui/create-analysis-form";
   import {DocumentationSourceBrandMark} from "@/modules/analysis-create/ui/items/documentation-source-brand-mark";
   import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
   
   import {TRACKER_REFERENCES_COPY} from "../constants/tracker-references.constants";
   import type {TrackerReferencesProps} from "../types/tracker-references.types";
   
   /**
    * Рендерит UI-блок `Tracker References` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function TrackerReferences(props: TrackerReferencesProps) {
     if (props.items.length === 0) {
       return null;
     }
   
     const bindingsByTrackerReference = new Map<
       string,
       typeof props.documentationBindings
     >();
   
     for (const binding of props.documentationBindings) {
       const currentBindings =
         bindingsByTrackerReference.get(binding.trackerReference) ?? [];
   
       bindingsByTrackerReference.set(binding.trackerReference, [
         ...currentBindings,
         binding,
       ]);
     }
   
     return (
       <div className="sova-label-row">
         {props.items.map((item) => {
           const trackerDocumentationBindings =
             bindingsByTrackerReference.get(item.reference) ?? [];
   
           return (
             <Label
               key={item.reference}
               type="close"
               theme="normal"
               size="m"
               closeButtonLabel={`${TRACKER_REFERENCES_COPY.removeLabelPrefix} ${item.reference}`}
               onCloseClick={() => props.onRemove(item.reference)}
             >
               <span className="analysis-create-form__tracker-reference-label">
                 <span className="analysis-create-form__tracker-reference-value">
                   {item.reference}
                 </span>
   
                 {item.includeChildTasks ? (
                   <Popover
                     placement={["top", "bottom"]}
                     offset={10}
                     hasArrow
                     openDelay={120}
                     closeDelay={90}
                     enableSafePolygon
                     className="analysis-create-form__tracker-reference-parent-popover"
                     content={
                       <div className="analysis-create-form__tracker-reference-parent-popover-content">
                         <div className="analysis-create-form__tracker-reference-parent-popover-header">
                           <Icon
                             data={CrownDiamond}
                             size={16}
                             className="analysis-create-form__tracker-reference-parent-popover-icon"
                           />
   
                           <Text as="span" variant="subheader-1">
                             {TRACKER_REFERENCES_COPY.parentPopoverTitle}
                           </Text>
                         </div>
   
                         <Text
                           as="p"
                           variant="body-1"
                           color="secondary"
                           className="analysis-create-form__tracker-reference-parent-popover-description"
                         >
                           {TRACKER_REFERENCES_COPY.parentPopoverDescription}
                         </Text>
                       </div>
                     }
                   >
                     <span
                       tabIndex={0}
                       aria-label={TRACKER_REFERENCES_COPY.parentMarkerAriaLabel}
                       className="analysis-create-form__tracker-reference-parent-marker"
                     >
                       <Icon
                         data={CrownDiamond}
                         size={15}
                         className="analysis-create-form__tracker-reference-parent-icon"
                       />
                     </span>
                   </Popover>
                 ) : null}
   
                 {trackerDocumentationBindings.length > 0 ? (
                   <Popover
                     placement={["top", "bottom"]}
                     offset={10}
                     hasArrow
                     openDelay={120}
                     closeDelay={110}
                     enableSafePolygon
                     className="analysis-create-form__tracker-reference-documentation-popover"
                     content={
                       <div className="analysis-create-form__tracker-reference-documentation-popover-content">
                         <div className="analysis-create-form__tracker-reference-documentation-popover-header">
                           <Icon
                             data={FileText}
                             size={16}
                             className="analysis-create-form__tracker-reference-documentation-popover-header-icon"
                           />
   
                           <Text as="span" variant="subheader-1">
                             {
                               TRACKER_REFERENCES_COPY
                                 .documentationPopoverTitle
                             }
                           </Text>
                         </div>
   
                         <Text
                           as="p"
                           variant="body-1"
                           color="secondary"
                           className="analysis-create-form__tracker-reference-documentation-popover-description"
                         >
                           {
                             TRACKER_REFERENCES_COPY
                               .documentationPopoverDescription
                           }
                         </Text>
   
                         <div className="analysis-create-form__tracker-reference-documentation-popover-list">
                           {trackerDocumentationBindings.map((binding) => {
                             const documentationTitle =
                               resolveDocumentationMeta(
                                 binding.documentationUrl,
                               ) ?? binding.documentationUrl;
                             const safeDocumentationUrl = sanitizeExternalHref(
                               binding.documentationUrl,
                             );
   
                             return (
                               <div
                                 key={`${binding.trackerReference}|${binding.documentationUrl}`}
                                 className="analysis-create-form__tracker-reference-documentation-popover-row"
                               >
                                 <div className="analysis-create-form__tracker-reference-documentation-popover-main">
                                   <a
                                     href={safeDocumentationUrl ?? "#"}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     aria-label={`${TRACKER_REFERENCES_COPY.documentationOpenAriaLabelPrefix} ${documentationTitle}`}
                                     className="analysis-create-form__tracker-reference-documentation-popover-link"
                                     onClick={(event) => {
                                       event.stopPropagation();
                                       if (!safeDocumentationUrl) {
                                         event.preventDefault();
                                       }
                                     }}
                                   >
                                     <DocumentationSourceBrandMark
                                       sourceKind={binding.sourceKind}
                                     />
   
                                     <span className="analysis-create-form__tracker-reference-documentation-popover-copy">
                                       <Text
                                         as="span"
                                         variant="body-1"
                                         className="analysis-create-form__tracker-reference-documentation-popover-host"
                                       >
                                         {documentationTitle}
                                       </Text>
   
                                       <Text
                                         as="span"
                                         variant="caption-2"
                                         color="secondary"
                                         className="analysis-create-form__tracker-reference-documentation-popover-url"
                                       >
                                         {binding.documentationUrl}
                                       </Text>
                                     </span>
                                   </a>
   
                                   <Button
                                     view="flat"
                                     size="s"
                                     aria-label={
                                       TRACKER_REFERENCES_COPY
                                         .documentationRemoveBindingAriaLabel
                                     }
                                     className="analysis-create-form__tracker-reference-documentation-popover-remove"
                                     onClick={(event) => {
                                       event.stopPropagation();
                                       props.onRemoveDocumentationBinding(binding);
                                     }}
                                   >
                                     <Icon data={Xmark} size={14} />
                                   </Button>
                                 </div>
                               </div>
                             );
                           })}
                         </div>
                       </div>
                     }
                   >
                     <span
                       tabIndex={0}
                       aria-label={
                         TRACKER_REFERENCES_COPY.documentationMarkerAriaLabel
                       }
                       className="analysis-create-form__tracker-reference-documentation-marker"
                     >
                       <Icon
                         data={FileText}
                         size={15}
                         className="analysis-create-form__tracker-reference-documentation-icon"
                       />
                     </span>
                   </Popover>
                 ) : null}
               </span>
             </Label>
           );
         })}
       </div>
     );
   }
