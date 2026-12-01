   import {Minus} from "@gravity-ui/icons";
   import {Button, Icon, Text, TextArea} from "@gravity-ui/uikit";
   
   import {TEST_CASE_LIMITS} from "@/modules/test-cases/constants/test-case-limits/test-case-limits.constants";
   import {emptyStep, updateStep} from "../helpers/helpers";
   import type {TestCaseStepsFieldsProps} from "../types/types";
   import "@/modules/test-cases/styles/test-case-steps-fields/test-case-steps-fields.css";
   
   /**
    * Рендерит UI-блок `Test Case Steps Fields` в составе модуля сгенерированных тест-кейсов.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function TestCaseStepsFields(
     props: TestCaseStepsFieldsProps,
   ) {
     const canAdd =
       props.draft.steps.length < TEST_CASE_LIMITS.steps.maxCount;
     const canRemove =
       props.draft.steps.length > TEST_CASE_LIMITS.steps.minCount;
   
     return (
       <section className="test-case-editor-section test-case-steps-fields">
         <div className="test-case-editor-section__header">
           <div className="test-case-editor-section__title-row">
             <Text
               as="h3"
               variant="subheader-1"
               className="test-case-editor-section__title"
             >
               Шаги
             </Text>
   
             <span className="test-case-editor-section__counter">
               {props.draft.steps.length}/{TEST_CASE_LIMITS.steps.maxCount}
             </span>
           </div>
         </div>
   
         {props.error ? (
           <span className="test-case-editor-field__error">{props.error}</span>
         ) : null}
   
         <div className="test-case-steps-fields__list">
           {props.draft.steps.map((step, index) => (
             <article className="test-case-steps-fields__item" key={index}>
               <div className="test-case-steps-fields__item-head">
                 <div className="test-case-steps-fields__item-title">
                   <span
                     className="test-case-steps-fields__index"
                     aria-hidden="true"
                   >
                     {index + 1}
                   </span>
   
                   <strong>Шаг {index + 1}</strong>
                 </div>
   
                 <Button
                   view="flat"
                   size="m"
                   aria-label={`Удалить шаг ${index + 1}`}
                   disabled={!canRemove}
                   onClick={(event) =>
                     props.onRequestStepRemoval(index, event.currentTarget)
                   }
                 >
                   <Icon data={Minus} size={16} />
                 </Button>
               </div>
   
               <div className="test-case-steps-fields__grid">
                 <div className="sova-field">
                   <span className="sova-field__label">Действие</span>
   
                   <div className="test-case-steps-fields__textarea-shell">
                     <TextArea
                       view="clear"
                       minRows={2}
                       maxRows={5}
                       size="m"
                       value={step.action}
                       className="test-case-steps-fields__textarea"
                       onUpdate={(action) =>
                         updateStep(props, index, {
                           ...step,
                           action,
                         })
                       }
                     />
                   </div>
                 </div>
   
                 <div className="sova-field">
                   <span className="sova-field__label">
                     Ожидаемый результат
                   </span>
   
                   <div className="test-case-steps-fields__textarea-shell">
                     <TextArea
                       view="clear"
                       minRows={2}
                       maxRows={5}
                       size="m"
                       value={step.expectedResult}
                       className="test-case-steps-fields__textarea"
                       onUpdate={(expectedResult) =>
                         updateStep(props, index, {
                           ...step,
                           expectedResult,
                         })
                       }
                     />
                   </div>
                 </div>
               </div>
             </article>
           ))}
         </div>
   
         <div className="test-case-steps-fields__add-action">
           <Button
             view="normal"
             size="l"
             className="test-case-editor-aux-action"
             disabled={!canAdd}
             onClick={() =>
               props.onChange({
                 ...props.draft,
                 steps: [...props.draft.steps, emptyStep()],
               })
             }
           >
             Добавить
           </Button>
         </div>
       </section>
     );
   }
