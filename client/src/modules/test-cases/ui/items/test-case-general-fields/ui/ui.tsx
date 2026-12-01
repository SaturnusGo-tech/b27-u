   import {FileText, Pencil} from "@gravity-ui/icons";
   import {
     Button,
     Icon,
     Link,
     Select,
     Text,
     TextArea,
     TextInput,
   } from "@gravity-ui/uikit";
   import {useState} from "react";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
   import {
     TEST_CASE_PRIORITY_OPTIONS,
     TEST_CASE_TYPE_OPTIONS,
   } from "@/modules/test-cases/constants/test-case-options/test-case-options.constants";
   import type {
     TestCasePriority,
     TestCaseType,
   } from "@/modules/test-cases/domain/test-case/test-case.types";
   import {resolveRenderableSource} from "../helpers/helpers";
   import type {
     EditableGeneralField,
     TestCaseGeneralFieldsProps,
     TestCaseSourceItemProps,
   } from "../types/types";
   import "@/modules/test-cases/styles/test-case-general-fields/test-case-general-fields.css";
   /**
    * Рендерит UI-блок `Test Case General Fields` в составе модуля сгенерированных тест-кейсов.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function TestCaseGeneralFields(props: TestCaseGeneralFieldsProps) {
     const [editingField, setEditingField] =
       useState<EditableGeneralField>(null);
   
     const priorityContent =
       TEST_CASE_PRIORITY_OPTIONS.find(
         (option) => option.value === props.draft.priority,
       )?.content ?? props.draft.priority;
   
     const typeContent =
       TEST_CASE_TYPE_OPTIONS.find(
         (option) => option.value === props.draft.testType,
       )?.content ?? props.draft.testType;
   
     const sources = props.draft.sourceIds.map((sourceId) =>
       resolveRenderableSource(sourceId, props.sourceReferences.get(sourceId)),
     );
   
     return (
       <section className="test-case-editor-section test-case-general-fields">
         <Text
           as="h3"
           variant="subheader-1"
           className="test-case-editor-section__title"
         >
           Основное
         </Text>
   
         <div className="test-case-general-fields__editable-list">
           <div className="test-case-general-fields__editable-row">
             <div className="test-case-general-fields__editable-content">
               <span className="sova-field__label">Название</span>
   
               {editingField === "title" ? (
                 <div className="test-case-general-fields__editor-shell">
                   <TextInput
                     autoFocus
                     view="clear"
                     size="m"
                     value={props.draft.title}
                     className="test-case-general-fields__inline-input"
                     onBlur={() => setEditingField(null)}
                     onKeyDown={(event) => {
                       if (event.key === "Enter" || event.key === "Escape") {
                         setEditingField(null);
                       }
                     }}
                     onUpdate={(title) =>
                       props.onChange({
                         ...props.draft,
                         title,
                       })
                     }
                   />
                 </div>
               ) : (
                 <Text
                   as="span"
                   variant="body-1"
                   className="test-case-general-fields__value"
                 >
                   {props.draft.title}
                 </Text>
               )}
   
               {props.errors.title ? (
                 <span className="test-case-editor-field__error">
                   {props.errors.title}
                 </span>
               ) : null}
             </div>
   
             <Button
               view="flat"
               size="m"
               className="test-case-general-fields__edit-button"
               aria-label="Редактировать название"
               onClick={() => setEditingField("title")}
             >
               <Icon data={Pencil} size={16} />
             </Button>
           </div>
   
           <div className="test-case-general-fields__editable-row">
             <div className="test-case-general-fields__editable-content">
               <span className="sova-field__label">Цель проверки</span>
   
               {editingField === "objective" ? (
                 <div className="test-case-general-fields__editor-shell test-case-general-fields__editor-shell--textarea">
                   <TextArea
                     autoFocus
                     view="clear"
                     minRows={3}
                     maxRows={7}
                     size="m"
                     value={props.draft.objective}
                     className="test-case-general-fields__inline-textarea"
                     onBlur={() => setEditingField(null)}
                     onKeyDown={(event) => {
                       if (event.key === "Escape") {
                         setEditingField(null);
                       }
                     }}
                     onUpdate={(objective) =>
                       props.onChange({
                         ...props.draft,
                         objective,
                       })
                     }
                   />
                 </div>
               ) : (
                 <Text
                   as="span"
                   variant="body-1"
                   className="test-case-general-fields__value test-case-general-fields__value--multiline"
                 >
                   {props.draft.objective}
                 </Text>
               )}
   
               {props.errors.objective ? (
                 <span className="test-case-editor-field__error">
                   {props.errors.objective}
                 </span>
               ) : null}
             </div>
   
             <Button
               view="flat"
               size="m"
               className="test-case-general-fields__edit-button"
               aria-label="Редактировать цель проверки"
               onClick={() => setEditingField("objective")}
             >
               <Icon data={Pencil} size={16} />
             </Button>
           </div>
   
           <div className="test-case-general-fields__editable-row">
             <div className="test-case-general-fields__editable-content">
               <span className="sova-field__label">Приоритет</span>
   
               {editingField === "priority" ? (
                 <Select
                   size="m"
                   width="max"
                   pin="round-round"
                   value={[props.draft.priority]}
                   options={[...TEST_CASE_PRIORITY_OPTIONS]}
                   className="test-case-general-fields__select"
                   popupClassName="test-case-general-fields__select-popup"
                   onUpdate={(value) => {
                     props.onChange({
                       ...props.draft,
                       priority:
                         (value[0] as TestCasePriority) ?? props.draft.priority,
                     });
                     setEditingField(null);
                   }}
                 />
               ) : (
                 <Text
                   as="span"
                   variant="body-1"
                   className="test-case-general-fields__value"
                 >
                   {priorityContent}
                 </Text>
               )}
             </div>
   
             <Button
               view="flat"
               size="m"
               className="test-case-general-fields__edit-button"
               aria-label="Редактировать приоритет"
               onClick={() => setEditingField("priority")}
             >
               <Icon data={Pencil} size={16} />
             </Button>
           </div>
   
           <div className="test-case-general-fields__editable-row">
             <div className="test-case-general-fields__editable-content">
               <span className="sova-field__label">Тип</span>
   
               {editingField === "testType" ? (
                 <Select
                   size="m"
                   width="max"
                   pin="round-round"
                   value={[props.draft.testType]}
                   options={[...TEST_CASE_TYPE_OPTIONS]}
                   className="test-case-general-fields__select"
                   popupClassName="test-case-general-fields__select-popup"
                   onUpdate={(value) => {
                     props.onChange({
                       ...props.draft,
                       testType:
                         (value[0] as TestCaseType) ?? props.draft.testType,
                     });
                     setEditingField(null);
                   }}
                 />
               ) : (
                 <Text
                   as="span"
                   variant="body-1"
                   className="test-case-general-fields__value"
                 >
                   {typeContent}
                 </Text>
               )}
             </div>
   
             <Button
               view="flat"
               size="m"
               className="test-case-general-fields__edit-button"
               aria-label="Редактировать тип"
               onClick={() => setEditingField("testType")}
             >
               <Icon data={Pencil} size={16} />
             </Button>
           </div>
         </div>
   
         <div className="sova-field test-case-general-fields__sources-field">
           <span className="sova-field__label">Источники</span>
   
           <div className="test-case-general-fields__sources">
             {sources.map((source, index) => (
               <TestCaseSourceItem
                 key={`${source.id}-${index}`}
                 source={source}
               />
             ))}
           </div>
   
           {props.errors.sourceIds ? (
             <span className="test-case-editor-field__error">
               {props.errors.sourceIds}
             </span>
           ) : null}
         </div>
       </section>
     );
   }
   
   function TestCaseSourceItem(props: TestCaseSourceItemProps) {
     const asset = resolveDocumentationSourceBrandAsset(props.source.sourceKind);
   
     const content = (
       <>
         <span
           className="test-case-general-fields__source-brand"
           aria-hidden="true"
         >
           {asset ? (
             <img
               alt=""
               src={asset}
               className="test-case-general-fields__source-logo"
             />
           ) : (
             <Icon
               data={FileText}
               size={22}
               className="test-case-general-fields__source-fallback-icon"
             />
           )}
         </span>
   
         <Text
           as="span"
           variant="body-1"
           className="test-case-general-fields__source-label"
           title={props.source.label}
         >
           {props.source.label}
         </Text>
   
         {props.source.href ? (
           <span
             className="test-case-general-fields__source-chevron"
             aria-hidden="true"
           />
         ) : null}
       </>
     );
   
     const safeHref = sanitizeExternalHref(props.source.href);

     if (!safeHref) {
       return (
         <div className="test-case-general-fields__source-item test-case-general-fields__source-item--static">
           {content}
         </div>
       );
     }
   
     return (
       <Link
         href={safeHref}
         target="_blank"
         rel="noopener noreferrer"
         view="primary"
         className="test-case-general-fields__source-item test-case-general-fields__source-item--link"
         aria-label={`Открыть источник ${props.source.label}`}
       >
         {content}
       </Link>
     );
   }
