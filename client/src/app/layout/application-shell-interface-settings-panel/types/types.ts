   import type {ApplicationTheme} from "@/shared/theme/application-theme";
   import type {ApplicationI18nDictionary} from "@/shared/i18n";

   export interface ApplicationShellInterfaceThemeOption {
     theme: ApplicationTheme;
     titleKey: "interfaceThemeLight" | "interfaceThemeDark";
   }
   
   export interface ApplicationShellInterfaceThemeOptionViewModel
     extends ApplicationShellInterfaceThemeOption {
     title: string;
     isSelected: boolean;
   }
   
   export interface ApplicationShellInterfaceSettingsPanelViewProps {
     themeOptions: readonly ApplicationShellInterfaceThemeOptionViewModel[];
     onThemeSelect: (theme: ApplicationTheme) => void;
     labels: ApplicationI18nDictionary["applicationShell"];
   }
