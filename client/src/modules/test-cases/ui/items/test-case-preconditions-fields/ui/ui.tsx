   import {Minus} from "@gravity-ui/icons";
   import {Button, Icon, Text, TextInput} from "@gravity-ui/uikit";
   
   import {TEST_CASE_LIMITS} from "@/modules/test-cases/constants/test-case-limits/test-case-limits.constants";
   import {removeAt, replaceAt} from "../helpers/helpers";
   import type {TestCasePreconditionsFieldsProps} from "../types/types";
   import "@/modules/test-cases/styles/test-case-preconditions-fields/test-case-preconditions-fields.css";
   
   /**
    * Рендерит UI-блок `Test Case Preconditions Fields` в составе модуля сгенерированных тест-кейсов.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function TestCasePreconditionsFields(
     props: TestCasePreconditionsFieldsProps,
   ) {
     const canAdd =
       props.draft.preconditions.length <
       TEST_CASE_LIMITS.preconditions.maxCount;
   
     return (
       <section className="test-case-editor-section test-case-preconditions-fields">
         <div className="test-case-editor-section__header">
           <div className="test-case-editor-section__title-row">
             <Text
               as="h3"
               variant="subheader-1"
               className="test-case-editor-section__title"
             >
               Предусловия
             </Text>
   
             <span className="test-case-editor-section__counter">
               {props.draft.preconditions.length}/
               {TEST_CASE_LIMITS.preconditions.maxCount}
             </span>
           </div>
   
           <Button
             view="normal"
             size="m"
             className="test-case-editor-aux-action"
             disabled={!canAdd}
             onClick={() =>
               props.onChange({
                 ...props.draft,
                 preconditions: [...props.draft.preconditions, ""],
               })
             }
           >
             Добавить
           </Button>
         </div>
   
         {props.error ? (
           <span className="test-case-editor-field__error">{props.error}</span>
         ) : null}
   
         {props.draft.preconditions.length === 0 ? (
           <span className="sova-muted-text">Предусловия не заданы.</span>
         ) : null}
   
         <div className="test-case-preconditions-fields__list">
           {props.draft.preconditions.map((precondition, index) => (
             <div className="test-case-preconditions-fields__row" key={index}>
               <span
                 className="test-case-preconditions-fields__index"
                 aria-hidden="true"
               >
                 {index + 1}
               </span>
   
               <div className="test-case-preconditions-fields__input-shell">
                 <TextInput
                   view="clear"
                   size="m"
                   value={precondition}
                   className="test-case-preconditions-fields__input"
                   onUpdate={(value) =>
                     props.onChange({
                       ...props.draft,
                       preconditions: replaceAt(
                         props.draft.preconditions,
                         index,
                         value,
                       ),
                     })
                   }
                 />
               </div>
   
               <Button
                 view="flat"
                 size="m"
                 aria-label={`Удалить предусловие ${index + 1}`}
                 onClick={() =>
                   props.onChange({
                     ...props.draft,
                     preconditions: removeAt(props.draft.preconditions, index),
                   })
                 }
               >
                 <Icon data={Minus} size={16} />
               </Button>
             </div>
           ))}
         </div>
       </section>
     );
   }
