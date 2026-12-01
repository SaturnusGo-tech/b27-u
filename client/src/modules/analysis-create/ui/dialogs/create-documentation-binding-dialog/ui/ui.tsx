   import {Dialog, Select, Text} from "@gravity-ui/uikit";

   import {resolveDocumentationMeta} from "@/modules/analysis-create/ui/create-analysis-form";
   import {DocumentationSourceBrandMark} from "@/modules/analysis-create/ui/items/documentation-source-brand-mark";
   
   import {CREATE_DOCUMENTATION_BINDING_DIALOG_COPY} from "../constants/constants";
   import type {CreateDocumentationBindingDialogProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Documentation Binding Dialog` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function CreateDocumentationBindingDialog(
     props: CreateDocumentationBindingDialogProps,
   ) {
     const trackerOptions = props.trackerReferences.map((reference) => ({
       value: reference.reference,
       content: reference.reference,
     }));
   
     return (
       <Dialog
         open={props.open}
         onClose={props.onClose}
         size="m"
         hasCloseButton
         className="analysis-create-form__documentation-binding-dialog-shell"
         modalClassName="analysis-create-form__documentation-binding-dialog-modal"
       >
         <Dialog.Header
           caption={CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.title}
         />
   
         <Dialog.Body>
           <div className="analysis-create-form__documentation-binding-dialog">
             <Text
               as="p"
               variant="body-1"
               color="secondary"
               className="analysis-create-form__documentation-binding-dialog-description"
             >
               {CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.description}
             </Text>
   
             <div className="analysis-create-form__documentation-binding-dialog-list">
               {props.pendingBindings.map((binding) => (
                 <div
                   key={binding.documentationUrl}
                   className="analysis-create-form__documentation-binding-dialog-item"
                 >
                   <div className="analysis-create-form__documentation-binding-dialog-source">
                     <Text as="span" variant="caption-2" color="secondary">
                       {CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.sourceLabel}
                     </Text>
   
                     <div className="analysis-create-form__documentation-binding-dialog-source-row">
                       <DocumentationSourceBrandMark
                         sourceKind={binding.sourceKind}
                       />
   
                       <div className="analysis-create-form__documentation-binding-dialog-source-copy">
                         <Text
                           as="span"
                           variant="body-2"
                           className="analysis-create-form__documentation-binding-dialog-host"
                         >
                           {resolveDocumentationMeta(binding.documentationUrl) ??
                             binding.documentationUrl}
                         </Text>
   
                         <Text
                           as="span"
                           variant="caption-2"
                           color="secondary"
                           className="analysis-create-form__documentation-binding-dialog-url"
                         >
                           {binding.documentationUrl}
                         </Text>
                       </div>
                     </div>
                   </div>
   
                   <div className="analysis-create-form__documentation-binding-dialog-target">
                     <Text as="span" variant="caption-2" color="secondary">
                       {CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.targetLabel}
                     </Text>
   
                     <Select
                       size="l"
                       width="max"
                       filterable={props.trackerReferences.length > 8}
                       placeholder={
                         CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.selectPlaceholder
                       }
                       value={
                         binding.trackerReference
                           ? [binding.trackerReference]
                           : []
                       }
                       options={trackerOptions}
                       onUpdate={(values) => {
                         props.onTrackerReferenceChange(
                           binding.documentationUrl,
                           values[0] ?? null,
                         );
                       }}
                     />
                   </div>
                 </div>
               ))}
             </div>
           </div>
         </Dialog.Body>
   
         <Dialog.Footer
           onClickButtonCancel={props.onClose}
           onClickButtonApply={props.onConfirm}
           textButtonCancel={
             CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.cancelButton
           }
           textButtonApply={
             CREATE_DOCUMENTATION_BINDING_DIALOG_COPY.applyButton
           }
         />
       </Dialog>
     );
   }
