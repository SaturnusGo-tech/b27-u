   import {FileText} from "@gravity-ui/icons";
   import {Button, Icon, Text, TextArea} from "@gravity-ui/uikit";
   
import {CreateAnalysisDocumentationSources} from "@/modules/analysis-create/ui/blocks/create-analysis-documentation-sources";
import {TrackerReferences} from "@/modules/analysis-create/ui/tracker-references";
import {useApplicationI18n} from "@/shared/i18n";
   
   import type {CreateAnalysisContextStepProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Analysis Context Step` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function CreateAnalysisContextStep(
     props: CreateAnalysisContextStepProps,
   ) {
     const {t} = useApplicationI18n();
     const copy = t.analysisCreate;

     return (
       <section className="analysis-create-form__workflow-step">
         <div className="analysis-create-form__step-rail">
           <span
             aria-hidden="true"
             className="analysis-create-form__step-marker analysis-create-form__step-marker--context"
           >
             <Icon
               data={FileText}
               size={18}
               className="analysis-create-form__step-icon"
             />
           </span>
         </div>
   
         <div className="analysis-create-form__step-content">
           <div className="analysis-create-form__step-heading">
             <Text as="h2" variant="subheader-2">
               {copy.contextTitle}
             </Text>
   
             <Text as="p" variant="body-1" color="secondary">
               {copy.contextDescription}
             </Text>
           </div>
   
           <div className="analysis-create-form__context-editor">
             <div className="analysis-create-form__context-header">
               <div className="analysis-create-form__context-title">
                 <Text as="span" variant="body-2">
                   {copy.trackerTitle}
                 </Text>
   
                 <Text as="span" variant="caption-2" color="secondary">
                   {copy.trackerDescription}
                 </Text>
               </div>
             </div>
   
             <TrackerReferences
               items={props.trackerReferences}
               documentationBindings={props.documentationBindings}
               onRemove={props.onRemoveTrackerReference}
               onRemoveDocumentationBinding={props.onRemoveDocumentationBinding}
             />
   
             <TextArea
               className="analysis-create-form__tracker-text-area"
               size="l"
               minRows={4}
               maxRows={8}
               value={props.trackerDraft}
               placeholder={copy.trackerPlaceholder}
               onUpdate={props.onTrackerDraftChange}
             />
   
             <div className="analysis-create-form__tracker-actions">
               <Text as="span" variant="caption-2" color="secondary">
                 {copy.trackerHint}
               </Text>
   
               <Button
                 view="outlined"
                 size="l"
                 onClick={props.onAddTrackerReferences}
               >
                 {copy.addTrackerReferencesButton}
               </Button>
             </div>
   
             <CreateAnalysisDocumentationSources
               isDocumentationEditorExpanded={
                 props.isDocumentationEditorExpanded
               }
               documentationDraft={props.documentationDraft}
               onDocumentationEditorToggle={
                 props.onDocumentationEditorToggle
               }
               onDocumentationDraftChange={props.onDocumentationDraftChange}
               onAddDocumentationDraft={props.onAddDocumentationDraft}
             />
           </div>
         </div>
       </section>
     );
   }
