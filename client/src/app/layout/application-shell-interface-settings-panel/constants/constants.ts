import type {ApplicationShellInterfaceThemeOption} from "../types/types";
   
   export const APPLICATION_SHELL_INTERFACE_THEME_OPTIONS = [
     {
       theme: "light",
       titleKey: "interfaceThemeLight",
     },
     {
       theme: "dark",
       titleKey: "interfaceThemeDark",
     },
   ] as const satisfies readonly ApplicationShellInterfaceThemeOption[];
