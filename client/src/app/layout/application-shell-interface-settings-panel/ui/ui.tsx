import {Text} from "@gravity-ui/uikit";

import type {ApplicationShellInterfaceSettingsPanelViewProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Application Shell Interface Settings Panel View` в составе глобального application shell.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
export function ApplicationShellInterfaceSettingsPanelView({
  themeOptions,
  labels,
  onThemeSelect,
}: ApplicationShellInterfaceSettingsPanelViewProps) {
     return (
       <section className="sova-shell__settings-cascade-detail">
         <div className="sova-shell__settings-interface-panel">
           <header className="sova-shell__settings-interface-header">
            <Text as="span" variant="subheader-2">
              {labels.appearanceSettings}
            </Text>
           </header>
   
           <div className="sova-shell__settings-interface-content">
             <section className="sova-shell__appearance-settings">
               <div className="sova-shell__appearance-theme-row">
                 <Text
                   as="span"
                   variant="body-2"
                   className="sova-shell__appearance-theme-label"
                 >
                  {labels.interfaceThemeTitle}
                 </Text>
   
                 <div
                   className="sova-shell__appearance-theme-segment"
                   role="radiogroup"
                  aria-label={labels.interfaceThemeTitle}
                 >
                   {themeOptions.map((option) => (
                     <button
                       key={option.theme}
                       type="button"
                       role="radio"
                       aria-checked={option.isSelected}
                       className={
                         option.isSelected
                           ? "sova-shell__appearance-theme-segment-item sova-shell__appearance-theme-segment-item--selected"
                           : "sova-shell__appearance-theme-segment-item"
                       }
                       onClick={() => onThemeSelect(option.theme)}
                     >
                       {option.title}
                     </button>
                   ))}
                 </div>
               </div>
             </section>
           </div>
         </div>
       </section>
     );
   }
