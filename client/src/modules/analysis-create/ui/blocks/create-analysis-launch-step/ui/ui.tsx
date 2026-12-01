   import {Gear, Sliders} from "@gravity-ui/icons";
   import {Button, Icon, Text} from "@gravity-ui/uikit";
   
   import {
     ANALYSIS_LANGUAGE_OPTIONS,
     ANALYSIS_MODE_OPTIONS,
   } from "@/modules/analysis-create/constants";
   import {CreateAnalysisSummaryHelp} from "@/modules/analysis-create/ui/blocks/create-analysis-summary-help";
   import {useApplicationI18n} from "@/shared/i18n";
   
   import type {CreateAnalysisLaunchStepProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Analysis Launch Step` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
   */
   export function CreateAnalysisLaunchStep(props: CreateAnalysisLaunchStepProps) {
     const {language, t} = useApplicationI18n();
     const copy = t.analysisCreate;
     const modeOptions = ANALYSIS_MODE_OPTIONS.map((option) => ({
       ...option,
       ...resolveModeCopy(option.value, t.analysisModes),
     }));
     const selectedModeOption = modeOptions.find(
       (option) => option.value === props.mode,
     );
   
     const selectedLanguageOption = ANALYSIS_LANGUAGE_OPTIONS.find(
       (option) => option.value === props.language,
     );
   
     const trackerReferencesSummary = resolveTrackerReferencesSummary(
       props.trackerReferencesCount,
       language,
       copy,
     );
   
     const documentationSummary = resolveDocumentationSummary(
       props.documentationBindingsCount,
       language,
       copy,
     );
   
     return (
       <section className="analysis-create-form__workflow-step">
         <div className="analysis-create-form__step-rail">
           <span
             aria-hidden="true"
             className="analysis-create-form__step-marker analysis-create-form__step-marker--launch"
           >
             <Icon
               data={Sliders}
               size={18}
               className="analysis-create-form__step-icon"
             />
           </span>
         </div>
   
         <div className="analysis-create-form__step-content">
           <div className="analysis-create-form__step-heading">
             <Text as="h2" variant="subheader-2">
               {copy.launchTitle}
             </Text>
   
             <Text as="p" variant="body-1" color="secondary">
               {copy.launchDescription}
             </Text>
           </div>
   
           <div className="analysis-create-form__launch-summary">
             <div className="analysis-create-form__launch-summary-header">
               <div className="analysis-create-form__launch-summary-header-copy">
                 <Text
                   as="span"
                   variant="caption-2"
                   color="secondary"
                   className="analysis-create-form__launch-summary-kicker"
                 >
                   {copy.configurationLabel}
                 </Text>
   
                 <Text
                   as="h3"
                   variant="subheader-2"
                   className="analysis-create-form__launch-summary-title"
                 >
                   {copy.configurationTitle}
                 </Text>
               </div>
   
               <Button
                 view="action"
                 size="m"
                 className="analysis-create-form__summary-parameters-button"
                 onClick={props.onOpenRequirementsConfiguration}
               >
                 <span className="analysis-create-form__summary-parameters-content">
                   <Icon
                     data={Gear}
                     size={16}
                     className="analysis-create-form__summary-parameters-icon"
                   />
   
                   <span>
                     {copy.openParametersButton}
                   </span>
                 </span>
               </Button>
             </div>
   
             <div className="analysis-create-form__launch-summary-layout">
               <div className="analysis-create-form__launch-summary-primary">
                 <LaunchHighlight
                   label={copy.modeLabel}
                   value={
                     selectedModeOption?.label ??
                     copy.emptySummaryValue
                   }
                   withHelp
                 />
   
                 <LaunchHighlight
                   label={copy.templateLabel}
                   value={
                     props.selectedTemplateTitle ??
                     copy.templateEmpty
                   }
                 />
               </div>
   
               <dl className="analysis-create-form__launch-summary-meta">
                 <LaunchMetaRow
                   label={
                     copy.trackerReferencesLabel
                   }
                   value={trackerReferencesSummary}
                 />
   
                 <LaunchMetaRow
                   label={copy.documentationLabel}
                   value={documentationSummary}
                 />
   
   
                 <LaunchMetaRow
                   label={
                     copy.trackerPublicationLabel
                   }
                   value={
                     props.populateTrackerTask
                       ? copy.trackerPublicationEnabled
                       : copy.trackerPublicationDisabled
                   }
                 />

                 <LaunchMetaRow
                   label={copy.tmsPublicationLabel}
                   value={
                     props.publishTestCasesToTms
                       ? copy.tmsPublicationEnabled
                       : copy.tmsPublicationDisabled
                   }
                 />

                 <LaunchMetaRow
                   label={copy.wikiDocumentationLabel}
                   value={resolveWikiDocumentationSummary(
                     props.wikiDocumentation,
                     copy,
                   )}
                 />

                 <LaunchMetaRow
                   label={copy.languageLabel}
                   value={
                     selectedLanguageOption?.content ??
                     copy.emptySummaryValue
                   }
                 />
               </dl>
             </div>
           </div>
         </div>
       </section>
     );
   }
   
   function LaunchHighlight(
     props: Readonly<{
       label: string;
       value: string;
       withHelp?: boolean;
     }>,
   ) {
     return (
       <div className="analysis-create-form__launch-highlight">
         <div className="analysis-create-form__launch-highlight-label">
           <Text as="span" variant="caption-2" color="secondary">
             {props.label}
           </Text>
   
           {props.withHelp ? <CreateAnalysisSummaryHelp /> : null}
         </div>
   
         <Text
           as="span"
           variant="subheader-1"
           className="analysis-create-form__launch-highlight-value"
         >
           {props.value}
         </Text>
       </div>
     );
   }
   
   function LaunchMetaRow(
     props: Readonly<{
       label: string;
       value: string;
     }>,
   ) {
     return (
       <div className="analysis-create-form__launch-summary-meta-row">
         <dt>
           <Text as="span" variant="caption-2" color="secondary">
             {props.label}
           </Text>
         </dt>
   
         <dd>
           <Text as="span" variant="body-2">
             {props.value}
           </Text>
         </dd>
       </div>
     );
   }
   
   function resolveTrackerReferencesSummary(
     trackerReferencesCount: number,
     language: "ru" | "en",
     copy: ReturnType<typeof useApplicationI18n>["t"]["analysisCreate"],
   ): string {
     if (trackerReferencesCount === 0) {
       return copy.trackerReferencesEmpty;
     }

   if (language === "en") {
      return `${trackerReferencesCount} ${
        trackerReferencesCount === 1 ? "source" : "sources"
      }`;
    }
   
     return `${trackerReferencesCount} ${resolveTrackerReferenceCountLabel(
       trackerReferencesCount,
     )}`;
   }
   
   function resolveTrackerReferenceCountLabel(count: number): string {
     const lastTwoDigits = count % 100;
     const lastDigit = count % 10;
   
     if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return "источников";
    }
  
    if (lastDigit === 1) {
      return "источник";
    }
  
    if (lastDigit >= 2 && lastDigit <= 4) {
      return "источника";
    }
  
    return "источников";
  }
   
   function resolveDocumentationSummary(
     documentationBindingsCount: number,
     language: "ru" | "en",
     copy: ReturnType<typeof useApplicationI18n>["t"]["analysisCreate"],
   ): string {
     if (documentationBindingsCount === 0) {
       return copy.documentationEmpty;
     }

     if (language === "en") {
       return `${documentationBindingsCount} ${
         documentationBindingsCount === 1 ? "link" : "links"
       }`;
     }
   
     return `${documentationBindingsCount} ${resolveDocumentationBindingCountLabel(
       documentationBindingsCount,
     )}`;
   }
   
   function resolveDocumentationBindingCountLabel(count: number): string {
     const lastTwoDigits = count % 100;
     const lastDigit = count % 10;
   
     if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
       return "привязок";
     }
   
     if (lastDigit === 1) {
       return "привязка";
     }
   
     if (lastDigit >= 2 && lastDigit <= 4) {
       return "привязки";
     }
   
     return "привязок";
   }

   function resolveWikiDocumentationSummary(
     wikiDocumentation: CreateAnalysisLaunchStepProps["wikiDocumentation"],
     copy: ReturnType<typeof useApplicationI18n>["t"]["analysisCreate"],
   ): string {
     if (!wikiDocumentation.writeConsent) {
       return copy.wikiDocumentationDraftOnly;
     }

     return wikiDocumentation.mode === "update_existing"
       ? copy.wikiDocumentationUpdate
       : copy.wikiDocumentationCreate;
   }

   function resolveModeCopy(
     value: (typeof ANALYSIS_MODE_OPTIONS)[number]["value"],
     copy: ReturnType<typeof useApplicationI18n>["t"]["analysisModes"],
   ) {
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
