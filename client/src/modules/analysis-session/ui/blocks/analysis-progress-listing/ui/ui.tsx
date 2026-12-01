   import {Select, Table, Text, TextInput} from "@gravity-ui/uikit";

   import {
     ANALYSIS_PROGRESS_STAGE_FILTER_OPTIONS,
     ANALYSIS_PROGRESS_STATUS_FILTER_OPTIONS,
   } from "@/modules/analysis-session/constants";
   import "@/modules/analysis-session/styles/analysis-progress-listing/analysis-progress-listing.css";
   
   import {ANALYSIS_PROGRESS_LISTING_COPY} from "../constants/constants";
   import {
     ANALYSIS_PROGRESS_LISTING_COLUMNS,
     resolveProgressStageFilter,
     resolveProgressStatusFilter,
   } from "../helpers/helpers";
   import type {AnalysisProgressListingProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Analysis Progress Listing` в составе экрана хода анализа и live-прогресса.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function AnalysisProgressListing(props: AnalysisProgressListingProps) {
     return (
       <section className="analysis-progress-listing">
         <div className="analysis-progress-listing__header">
           <div className="analysis-progress-listing__copy">
             <Text
               as="h2"
               variant="subheader-2"
               className="analysis-progress-listing__title"
             >
               {ANALYSIS_PROGRESS_LISTING_COPY.title}
             </Text>
   
             <Text
               as="p"
               variant="body-1"
               color="secondary"
               className="analysis-progress-listing__description"
             >
               {ANALYSIS_PROGRESS_LISTING_COPY.description}
             </Text>
           </div>
   
           <span className="analysis-progress-listing__count">
             {props.visibleEventsCount} из {props.totalEventsCount} событий
           </span>
         </div>
   
         <div className="analysis-progress-listing__toolbar">
           <TextInput
             size="l"
             hasClear
             value={props.searchValue}
             placeholder={ANALYSIS_PROGRESS_LISTING_COPY.searchPlaceholder}
             className="analysis-progress-listing__search"
             onUpdate={props.onSearchValueChange}
           />
   
           <Select
             size="l"
             width="max"
             pin="round-round"
             value={[props.statusFilter]}
             options={ANALYSIS_PROGRESS_STATUS_FILTER_OPTIONS}
             placeholder={ANALYSIS_PROGRESS_LISTING_COPY.statusFilterPlaceholder}
             className="analysis-progress-listing__select"
             popupClassName="analysis-progress-listing__select-popup"
             onUpdate={(values) => {
               props.onStatusFilterChange(resolveProgressStatusFilter(values));
             }}
           />
   
           <Select
             size="l"
             width="max"
             pin="round-round"
             value={[props.stageFilter]}
             options={ANALYSIS_PROGRESS_STAGE_FILTER_OPTIONS}
             placeholder={ANALYSIS_PROGRESS_LISTING_COPY.stageFilterPlaceholder}
             className="analysis-progress-listing__select"
             popupClassName="analysis-progress-listing__select-popup"
             onUpdate={(values) => {
               props.onStageFilterChange(resolveProgressStageFilter(values));
             }}
           />
         </div>
   
         <div className="analysis-progress-listing__table-shell">
           <Table
             data={[...props.events]}
             columns={ANALYSIS_PROGRESS_LISTING_COLUMNS}
             getRowId={(event) => String(event.sequence)}
             verticalAlign="top"
             edgePadding
             emptyMessage={ANALYSIS_PROGRESS_LISTING_COPY.emptyMessage}
             className="analysis-progress-listing__table"
           />
         </div>
       </section>
     );
   }