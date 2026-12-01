   export type ApplicationTheme = "light" | "dark" | "system";
   export type ResolvedApplicationTheme = "light" | "dark";
   
   export interface ApplicationThemeContextValue {
     theme: ApplicationTheme;
     resolvedTheme: ResolvedApplicationTheme;
     setTheme: (theme: ApplicationTheme) => void;
   }