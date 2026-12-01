   import {Xmark} from "@gravity-ui/icons";
   import {Icon, Text} from "@gravity-ui/uikit";
   import {useState} from "react";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   import type {RequirementsReviewScopeDocumentationLink} from "@/modules/requirements-review/domain/review-scope-context/review-scope-context.types";
   import "@/modules/requirements-review/styles/requirements-review-scope-context/requirements-review-scope-context.css";
   
   import {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY} from "../constants/constants";
   import type {RequirementsReviewScopeContextProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Requirements Review Scope Context` в составе экрана review требований.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function RequirementsReviewScopeContext(
     props: RequirementsReviewScopeContextProps,
   ) {
     const [activeDocumentation, setActiveDocumentation] =
       useState<RequirementsReviewScopeDocumentationLink | null>(null);

     return (
       <section className="requirements-review-scope-context">
         <header className="requirements-review-scope-context__header">
           <Text
             as="span"
             variant="caption-2"
             color="secondary"
             className="requirements-review-scope-context__eyebrow"
           >
             {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.eyebrow}
           </Text>
   
           <div className="requirements-review-scope-context__heading">
             <Text
               as="h3"
               variant="subheader-2"
               className="requirements-review-scope-context__tracker-key"
             >
               {props.trackerKey}
             </Text>
   
             <Text
               as="p"
               variant="body-1"
               color="secondary"
               className="requirements-review-scope-context__tracker-title"
             >
               {props.trackerTitle ??
                 REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.fallbackTitle}
             </Text>
           </div>
         </header>
   
         <div className="requirements-review-scope-context__grid">
           <article className="requirements-review-scope-context__panel">
             <Text
               as="h4"
               variant="subheader-1"
               className="requirements-review-scope-context__panel-title"
             >
               {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.documentationTitle}
             </Text>
   
             {props.documentationLinks.length > 0 ? (
               <div className="requirements-review-scope-context__documentation-list">
                 {props.documentationLinks.map((documentation) => {
                   return (
                     <button
                       key={documentation.documentationUrl}
                       type="button"
                       onClick={() => setActiveDocumentation(documentation)}
                       aria-label={`${REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.openDocumentationAriaLabelPrefix} ${documentation.title}`}
                       className="requirements-review-scope-context__documentation-link"
                     >
                       <DocumentationThumbnail documentation={documentation} />
   
                       <span className="requirements-review-scope-context__documentation-copy">
                         <Text
                           as="span"
                           variant="body-1"
                           className="requirements-review-scope-context__documentation-title"
                         >
                           {documentation.title}
                         </Text>
   
                         <Text
                           as="span"
                           variant="caption-2"
                           color="secondary"
                           className="requirements-review-scope-context__documentation-url"
                         >
                           {documentation.documentationUrl}
                         </Text>
                       </span>
   
                       <span
                         aria-hidden="true"
                         className="requirements-review-scope-context__documentation-chevron"
                       />
                     </button>
                   );
                 })}
               </div>
             ) : (
               <Text
                 as="p"
                 variant="body-1"
                 color="secondary"
                 className="requirements-review-scope-context__empty"
               >
                 {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.documentationEmpty}
               </Text>
             )}
           </article>
   
           <article className="requirements-review-scope-context__panel">
             <Text
               as="h4"
               variant="subheader-1"
               className="requirements-review-scope-context__panel-title"
             >
               {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.relatedTasksTitle}
             </Text>
   
             {props.relatedTasks.length > 0 ? (
               <div className="requirements-review-scope-context__tasks-list">
                 {props.relatedTasks.map((task) => (
                   <div
                     key={task.key}
                     className="requirements-review-scope-context__task-row"
                   >
                     <Text
                       as="span"
                       variant="body-2"
                       className="requirements-review-scope-context__task-key"
                     >
                       {task.key}
                     </Text>
   
                     <Text
                       as="span"
                       variant="caption-2"
                       color="secondary"
                       className="requirements-review-scope-context__task-title"
                     >
                       {task.title}
                     </Text>
                   </div>
                 ))}
               </div>
             ) : (
               <Text
                 as="p"
                 variant="body-1"
                 color="secondary"
                 className="requirements-review-scope-context__empty"
               >
                 {REQUIREMENTS_REVIEW_SCOPE_CONTEXT_COPY.relatedTasksEmpty}
               </Text>
             )}
           </article>
         </div>

         {activeDocumentation ? (
           <div
             role="dialog"
             aria-modal="true"
             aria-labelledby="requirements-review-document-reader-title"
             className="requirements-review-scope-context__reader-overlay"
           >
             <button
               type="button"
               aria-label="Закрыть просмотр документа"
               className="requirements-review-scope-context__reader-backdrop"
               onClick={() => setActiveDocumentation(null)}
             />

             <div className="requirements-review-scope-context__reader-dialog">
               <header className="requirements-review-scope-context__reader-header">
                 <span className="requirements-review-scope-context__reader-heading">
                   <Text
                     id="requirements-review-document-reader-title"
                     as="span"
                     variant="subheader-2"
                     className="requirements-review-scope-context__reader-title"
                   >
                     {activeDocumentation.title}
                   </Text>

                   <Text
                     as="span"
                     variant="caption-2"
                     color="secondary"
                     className="requirements-review-scope-context__reader-url"
                   >
                     {activeDocumentation.documentationUrl}
                   </Text>
                 </span>

                 <button
                   type="button"
                   aria-label="Закрыть просмотр документа"
                   className="requirements-review-scope-context__reader-close"
                   onClick={() => setActiveDocumentation(null)}
                 >
                   <Icon data={Xmark} size={18} />
                 </button>
               </header>

               <iframe
                 src={activeDocumentation.readerUrl}
                 title={activeDocumentation.title}
                 className="requirements-review-scope-context__reader-frame"
               />
             </div>
           </div>
         ) : null}
       </section>
     );
   }

   function DocumentationThumbnail(props: {
     documentation: RequirementsReviewScopeDocumentationLink;
   }) {
     const asset = props.documentation.isFileLike
       ? null
       : resolveDocumentationSourceBrandAsset(props.documentation.sourceKind);

     if (props.documentation.previewImageUrl) {
       return (
         <img
           alt=""
           aria-hidden="true"
           src={props.documentation.previewImageUrl}
           className="requirements-review-scope-context__documentation-preview"
         />
       );
     }

     if (asset) {
       return (
         <img
           alt=""
           aria-hidden="true"
           src={asset}
           className="requirements-review-scope-context__documentation-logo"
         />
       );
     }

     return (
       <span
         aria-hidden="true"
         className="requirements-review-scope-context__documentation-file-badge"
       >
         {fileBadge(props.documentation)}
       </span>
     );
   }

   function fileBadge(documentation: RequirementsReviewScopeDocumentationLink): string {
     const extension = documentation.fileExtension?.toUpperCase();

     if (!extension) {
       return "DOC";
     }

     if (extension === "JPEG") {
       return "JPG";
     }

     return extension.slice(0, 4);
   }
