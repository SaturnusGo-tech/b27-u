   import {Checkbox, HelpMark, Loader, Select, Text, TextInput} from "@gravity-ui/uikit";

import {ANALYSIS_MODE_OPTIONS} from "@/modules/analysis-create/constants";
import type {CreateAnalysisWikiDocumentationMode} from "@/modules/analysis-create/domain/create-analysis-request/create-analysis-request.types";
import {isAnalysisTemplateCompatibleWithMode} from "@/modules/analysis-create/service/analysis-template-selection/analysis-template-selection.service";
import {
  type ApplicationI18nDictionary,
  useApplicationI18n,
} from "@/shared/i18n";
import {getWikiBusinessDocumentationRootSlug} from "@/shared/config/wiki-business-root-slug/wiki-business-root-slug";
   
import type {CreateAnalysisRequirementsPanelProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Analysis Requirements Panel` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function CreateAnalysisRequirementsPanel(
     props: CreateAnalysisRequirementsPanelProps,
   ) {
     const {t} = useApplicationI18n();
     const createCopy = t.analysisCreate;
     const modeOptions = ANALYSIS_MODE_OPTIONS.map((option) => ({
       ...option,
       ...resolveModeCopy(option.value, t.analysisModes),
     }));
     const topSegmentOptions = modeOptions.filter(
       (option) => option.segmentRow === "top",
     );
     const bottomSegmentOptions = modeOptions.filter(
       (option) => option.segmentRow === "bottom",
     );
     const compatibleTemplates = props.templates.filter((template) =>
       isAnalysisTemplateCompatibleWithMode(template, props.mode),
     );
     const wikiBusinessRootSlug = getWikiBusinessDocumentationRootSlug();
     const wikiModeOptions: ReadonlyArray<{
       value: CreateAnalysisWikiDocumentationMode;
       content: string;
     }> = [
       {
         value: "create_page",
         content: createCopy.wikiCreateMode,
       },
       {
         value: "update_existing",
         content: createCopy.wikiUpdateMode,
       },
     ];

     return (
       <div className="analysis-create-form__drawer-panel">
         <header className="analysis-create-form__drawer-panel-header">
           <Text as="span" variant="subheader-2">
             {createCopy.requirementsTitle}
           </Text>
         </header>
   
         <div className="analysis-create-form__drawer-panel-content">
           <div className="analysis-create-form__requirements-panel-main">
             <section className="analysis-create-form__requirements-result">
               <Text
                 as="span"
                 variant="body-2"
                 className="analysis-create-form__requirements-result-title"
               >
                 {createCopy.resultCompositionLabel}
               </Text>
   
               <div
                 className="analysis-create-form__requirements-mode-controls"
                 role="radiogroup"
                 aria-label={
                   createCopy.resultCompositionLabel
                 }
               >
                 <div className="analysis-create-form__requirements-mode-row analysis-create-form__requirements-mode-row--top">
                   {topSegmentOptions.map((option) => (
                     <RequirementsModeOption
                       key={option.value}
                       option={option}
                       isSelected={props.mode === option.value}
                       onSelect={() => props.onModeChange(option.value)}
                     />
                   ))}
                 </div>
   
                 <div className="analysis-create-form__requirements-mode-row analysis-create-form__requirements-mode-row--bottom">
                   {bottomSegmentOptions.map((option) => (
                     <RequirementsModeOption
                       key={option.value}
                       option={option}
                       isSelected={props.mode === option.value}
                       onSelect={() => props.onModeChange(option.value)}
                     />
                   ))}
                 </div>
               </div>
             </section>

             <section className="analysis-create-form__requirements-template-group">
               <header className="analysis-create-form__requirements-group-header">
                 <Text
                   as="span"
                   variant="body-2"
                   className="analysis-create-form__requirements-result-title"
                 >
                   {createCopy.templateGroupLabel}
                 </Text>

                 <Text
                   as="span"
                   variant="caption-2"
                   color="secondary"
                   className="analysis-create-form__requirements-group-description"
                 >
                   {createCopy.templateGroupDescription}
                 </Text>
               </header>

               {props.isTemplatesLoading ? (
                 <Text
                   as="span"
                   variant="caption-2"
                   color="secondary"
                   className="analysis-create-form__requirements-template-state"
                 >
                   {createCopy.templateLoadingLabel}
                 </Text>
               ) : props.templatesErrorMessage ? (
                 <div className="analysis-create-form__requirements-template-error">
                   <Text
                     as="span"
                     variant="caption-2"
                     color="secondary"
                     className="analysis-create-form__requirements-template-state"
                   >
                     {props.templatesErrorMessage}
                   </Text>

                   <button
                     type="button"
                     className="analysis-create-form__requirements-template-retry"
                     onClick={props.onTemplatesRetry}
                   >
                     {createCopy.templateRetryLabel}
                   </button>
                 </div>
               ) : compatibleTemplates.length > 0 ? (
                 <div
                   className="analysis-create-form__requirements-template-controls"
                   role="radiogroup"
                   aria-label={createCopy.templateGroupLabel}
                 >
                   {compatibleTemplates.map((template) => (
                     <div
                       key={template.code}
                       className="analysis-create-form__requirements-mode-row analysis-create-form__requirements-mode-row--bottom analysis-create-form__requirements-template-row"
                     >
                       <RequirementsModeOption
                         option={{
                           label: template.title,
                           description:
                             template.description ||
                             createCopy.templateFallbackDescription,
                           helpAriaLabel: `${createCopy.templateHelpAriaLabel}: ${template.title}`,
                         }}
                         isSelected={props.selectedTemplateCode === template.code}
                         onSelect={() => props.onTemplateSelect(template.code)}
                       />
                     </div>
                   ))}
                 </div>
               ) : (
                 <Text
                   as="span"
                   variant="caption-2"
                   color="secondary"
                   className="analysis-create-form__requirements-template-state"
                 >
                   {createCopy.templateEmptyForModeLabel}
                 </Text>
               )}
             </section>
   
            <section className="analysis-create-form__requirements-publication-group">
              <header className="analysis-create-form__requirements-group-header">
                <Text
                  as="span"
                  variant="body-2"
                  className="analysis-create-form__requirements-result-title"
                >
                  {createCopy.publicationGroupLabel}
                </Text>

                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="analysis-create-form__requirements-group-description"
                >
                  {
                    createCopy.publicationGroupDescription
                  }
                </Text>
              </header>

              <section className="analysis-create-form__requirements-publication">
                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="analysis-create-form__requirements-subsection-title"
                >
                  {createCopy.trackerPublicationLabel}
                </Text>

                <Checkbox
                  size="l"
                  checked={props.populateTrackerTask}
                  title={
                    createCopy.trackerPublicationTitle
                  }
                  className="analysis-create-form__requirements-publication-checkbox"
                  onUpdate={props.onPopulateTrackerTaskChange}
                >
                  <Text
                    as="span"
                    variant="body-2"
                    className="analysis-create-form__requirements-publication-label"
                  >
                    {
                      createCopy.trackerPublicationTitle
                    }
                  </Text>
                </Checkbox>
              </section>

              <section className="analysis-create-form__requirements-publication">
                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="analysis-create-form__requirements-subsection-title"
                >
                  {createCopy.tmsPublicationLabel}
                </Text>

                <Checkbox
                  size="l"
                  checked={props.publishTestCasesToTms}
                  title={createCopy.tmsPublicationTitle}
                  className="analysis-create-form__requirements-publication-checkbox"
                  disabled={props.mode === "requirements_review"}
                  onUpdate={props.onPublishTestCasesToTmsChange}
                >
                  <Text
                    as="span"
                    variant="body-2"
                    className="analysis-create-form__requirements-publication-label"
                  >
                    {createCopy.tmsPublicationTitle}
                  </Text>
                </Checkbox>
              </section>

              <section className="analysis-create-form__requirements-wiki">
                <Text
                  as="span"
                  variant="caption-2"
                  color="secondary"
                  className="analysis-create-form__requirements-subsection-title"
                >
                  {createCopy.wikiDocumentationLabel}
                </Text>

                <Checkbox
                  size="l"
                  checked={props.wikiDocumentation.writeConsent}
                  title={
                    createCopy.wikiDocumentationTitle
                  }
                  className="analysis-create-form__requirements-publication-checkbox"
                  onUpdate={(checked) =>
                    props.onWikiDocumentationChange({
                      ...props.wikiDocumentation,
                      writeConsent: checked,
                      mode: checked ? "create_page" : "draft_only",
                    })
                  }
                >
                  <span className="analysis-create-form__wiki-consent-copy">
                    <Text
                      as="span"
                      variant="body-2"
                      className="analysis-create-form__requirements-publication-label"
                    >
                      {
                        createCopy.wikiDocumentationTitle
                      }
                    </Text>
                    <Text
                      as="span"
                      variant="caption-2"
                      color="secondary"
                      className="analysis-create-form__wiki-consent-description"
                    >
                      {
                        createCopy.wikiDocumentationDescription
                      }
                    </Text>
                  </span>
                </Checkbox>

                {props.wikiDocumentation.writeConsent ? (
                  <div className="analysis-create-form__wiki-fields">
                    <label className="analysis-create-form__wiki-field">
                      <Text as="span" variant="caption-2" color="secondary">
                        {createCopy.wikiModeLabel}
                      </Text>
                      <Select
                        size="m"
                        width="max"
                        value={[props.wikiDocumentation.mode]}
                        options={[...wikiModeOptions]}
                        onUpdate={(value) =>
                          props.onWikiDocumentationChange({
                            ...props.wikiDocumentation,
                            mode:
                              (value[0] as CreateAnalysisWikiDocumentationMode) ??
                              "create_page",
                          })
                        }
                      />
                    </label>

                    <label className="analysis-create-form__wiki-field">
                      <Text as="span" variant="caption-2" color="secondary">
                        {createCopy.wikiTargetRootLabel}
                      </Text>
                      <TextInput
                        size="m"
                        className="analysis-create-form__wiki-input"
                        value={props.wikiDocumentation.targetRootSlug ?? ""}
                        placeholder={createCopy.wikiTargetRootPlaceholder}
                        onUpdate={(value) =>
                          props.onWikiDocumentationChange({
                            ...props.wikiDocumentation,
                            targetRootSlug: value.trim() || null,
                          })
                        }
                      />
                      {wikiBusinessRootSlug ? (
                        <button
                          type="button"
                          className="analysis-create-form__wiki-root-hot-project"
                          aria-label={createCopy.wikiTargetRootQuickPickAriaLabel}
                          onClick={() =>
                            props.onWikiDocumentationChange({
                              ...props.wikiDocumentation,
                              targetRootSlug: wikiBusinessRootSlug,
                            })
                          }
                        >
                          <span className="analysis-create-form__wiki-root-hot-project-label">
                            {createCopy.wikiTargetRootQuickPickLabel}
                          </span>
                          <span className="analysis-create-form__wiki-root-hot-project-slug">
                            {wikiBusinessRootSlug}
                          </span>
                        </button>
                      ) : null}
                    </label>

                    <label className="analysis-create-form__wiki-field">
                      <Text as="span" variant="caption-2" color="secondary">
                        {createCopy.wikiPageSlugLabel}
                      </Text>
                      <TextInput
                        size="m"
                        className="analysis-create-form__wiki-input"
                        value={props.wikiDocumentation.pageSlug ?? ""}
                        placeholder={createCopy.wikiPageSlugPlaceholder}
                        onUpdate={(value) =>
                          props.onWikiDocumentationChange({
                            ...props.wikiDocumentation,
                            pageSlug: value.trim() || null,
                          })
                        }
                      />
                    </label>

                    <label className="analysis-create-form__wiki-field analysis-create-form__wiki-field--wide">
                      <Text as="span" variant="caption-2" color="secondary">
                        {createCopy.wikiTitleLabel}
                      </Text>
                      <TextInput
                        size="m"
                        className="analysis-create-form__wiki-input analysis-create-form__wiki-title-input"
                        value={props.wikiDocumentation.title ?? ""}
                        placeholder={createCopy.wikiTitlePlaceholder}
                        endContent={
                          props.isWikiTitleSuggestionPending ? (
                            <Loader
                              size="s"
                              className="analysis-create-form__wiki-title-loader"
                              aria-label={createCopy.wikiTitleSuggestLoadingLabel}
                            />
                          ) : null
                        }
                        onUpdate={(value) =>
                          props.onWikiDocumentationChange({
                            ...props.wikiDocumentation,
                            title: value.trim() || null,
                          })
                        }
                      />
                      <button
                        type="button"
                        className="analysis-create-form__wiki-title-suggest"
                        aria-label={createCopy.wikiTitleSuggestAriaLabel}
                        disabled={
                          !props.canSuggestWikiTitle ||
                          props.isWikiTitleSuggestionPending
                        }
                        onClick={props.onSuggestWikiDocumentationTitle}
                      >
                        {createCopy.wikiTitleSuggestLabel}
                      </button>
                    </label>
                  </div>
                ) : null}
              </section>
            </section>
           </div>
         </div>
       </div>
     );
   }
   
   function RequirementsModeOption(
     props: Readonly<{
       option: Readonly<{
         label: string;
         description: string;
         helpAriaLabel: string;
       }>;
       isSelected: boolean;
       onSelect: () => void;
     }>,
   ) {
     return (
       <div
         className={
           props.isSelected
             ? "analysis-create-form__requirements-mode-option analysis-create-form__requirements-mode-option--selected"
             : "analysis-create-form__requirements-mode-option"
         }
       >
         <button
           type="button"
           role="radio"
           aria-checked={props.isSelected}
           className="analysis-create-form__requirements-mode-button"
           onClick={props.onSelect}
         >
           <span className="analysis-create-form__requirements-mode-label">
             {props.option.label}
           </span>
         </button>
   
         <HelpMark
           aria-label={props.option.helpAriaLabel}
           iconSize="s"
           className="analysis-create-form__requirements-mode-help-mark"
           popoverProps={{
             placement: "top",
             hasArrow: true,
            offset: 8,
            className:
               "analysis-create-form__requirements-mode-help-popover-shell",
           }}
         >
            <div className="analysis-create-form__requirements-mode-help-popover analysis-create-form__requirements-mode-help-popover-surface">
             <Text
               as="span"
               variant="body-2"
               className="analysis-create-form__requirements-mode-help-title"
             >
               {props.option.label}
             </Text>
   
             <Text
               as="span"
               variant="caption-2"
               color="secondary"
               className="analysis-create-form__requirements-mode-help-description"
             >
               {props.option.description}
             </Text>
           </div>
         </HelpMark>
       </div>
     );
   }

function resolveModeCopy(
  value: (typeof ANALYSIS_MODE_OPTIONS)[number]["value"],
  copy: ApplicationI18nDictionary["analysisModes"],
): Readonly<{
  label: string;
  description: string;
  helpAriaLabel: string;
}> {
  if (value === "requirements_review") {
    return {
      label: copy.requirementsReviewLabel,
      description: copy.requirementsReviewDescription,
      helpAriaLabel: copy.requirementsReviewHelpAriaLabel,
    };
  }

  if (value === "test_cases_only") {
    return {
      label: copy.testCasesOnlyLabel,
      description: copy.testCasesOnlyDescription,
      helpAriaLabel: copy.testCasesOnlyHelpAriaLabel,
    };
  }

  return {
    label: copy.requirementsReviewAndTestCasesLabel,
    description: copy.requirementsReviewAndTestCasesDescription,
    helpAriaLabel: copy.requirementsReviewAndTestCasesHelpAriaLabel,
  };
}
