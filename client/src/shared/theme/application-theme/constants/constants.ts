   import type {
      ApplicationTheme,
      ResolvedApplicationTheme,
    } from "../types/types";
    
    export const APPLICATION_THEME_STORAGE_KEY = "sova.interface.theme";
    export const APPLICATION_THEME_DATA_ATTRIBUTE = "sovaTheme";
    export const APPLICATION_THEME_SYSTEM_MEDIA_QUERY =
      "(prefers-color-scheme: dark)";
    
    export const DEFAULT_APPLICATION_THEME: ApplicationTheme = "light";
    export const DEFAULT_RESOLVED_APPLICATION_THEME: ResolvedApplicationTheme =
      "light";
    
    export const APPLICATION_THEME_VALUES = [
      "light",
      "dark",
      "system",
    ] as const satisfies readonly ApplicationTheme[];