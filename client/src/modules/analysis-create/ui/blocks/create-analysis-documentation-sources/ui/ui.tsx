   import {Button, Text, TextInput} from "@gravity-ui/uikit";

import {useApplicationI18n} from "@/shared/i18n";

   import type {CreateAnalysisDocumentationSourcesProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Analysis Documentation Sources` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function CreateAnalysisDocumentationSources(
     props: CreateAnalysisDocumentationSourcesProps,
   ) {
     const {t} = useApplicationI18n();
     const copy = t.analysisCreate;
     const toggleAriaLabel = props.isDocumentationEditorExpanded
       ? copy.documentationSourcesCollapseAriaLabel
       : copy.documentationSourcesExpandAriaLabel;
   
     return (
       <div className="analysis-create-form__documentation-block">
         <div className="analysis-create-form__documentation-heading">
           <div className="analysis-create-form__documentation-heading-row">
             <Text as="span" variant="body-2">
               {copy.documentationSourcesTitle}
             </Text>
   
             <Text as="span" variant="caption-2" color="secondary">
               {copy.documentationSourcesOptionalLabel}
             </Text>
   
             <Button
               view="flat"
               size="s"
               aria-label={toggleAriaLabel}
               aria-expanded={props.isDocumentationEditorExpanded}
               className="analysis-create-form__documentation-toggle-button"
               onClick={props.onDocumentationEditorToggle}
             >
               <span
                 aria-hidden="true"
                 className={
                   props.isDocumentationEditorExpanded
                     ? "analysis-create-form__documentation-toggle-icon analysis-create-form__documentation-toggle-icon--expanded"
                     : "analysis-create-form__documentation-toggle-icon"
                 }
               />
             </Button>
           </div>
   
           <Text as="span" variant="caption-2" color="secondary">
             {copy.documentationSourcesDescription}
           </Text>
         </div>
   
         <div
           aria-hidden={!props.isDocumentationEditorExpanded}
           className={
             props.isDocumentationEditorExpanded
               ? "analysis-create-form__documentation-reveal analysis-create-form__documentation-reveal--expanded"
               : "analysis-create-form__documentation-reveal"
           }
         >
           <div className="analysis-create-form__documentation-reveal-inner">
             <div className="analysis-create-form__documentation-editor">
               <TextInput
                 size="l"
                 value={props.documentationDraft}
                 placeholder={copy.documentationSourcesPlaceholder}
                 onUpdate={props.onDocumentationDraftChange}
                 onKeyDown={(event) => {
                   if (event.key === "Enter") {
                     event.preventDefault();
                     props.onAddDocumentationDraft();
                   }
                 }}
               />
   
               <div className="analysis-create-form__documentation-actions">
                 <Text as="span" variant="caption-2" color="secondary">
                   {copy.documentationSourcesHint}
                 </Text>
   
                 <Button
                   view="outlined"
                   size="l"
                   onClick={props.onAddDocumentationDraft}
                 >
                   {copy.documentationSourcesAddButton}
                 </Button>
               </div>
             </div>
           </div>
         </div>
       </div>
     );
   }
