   import type {PropsWithChildren} from "react";
   import {useCallback, useEffect, useMemo, useState} from "react";
   
   import {APPLICATION_THEME_SYSTEM_MEDIA_QUERY} from "../constants/constants";
   import {ApplicationThemeContext} from "../context/context";
   import {
     applyResolvedApplicationThemeToDocument,
     getDefaultApplicationTheme,
     getSystemResolvedApplicationTheme,
     resolveApplicationTheme,
   } from "../helpers/helpers";
   import {
     readStoredApplicationTheme,
     writeStoredApplicationTheme,
   } from "../storage/storage";
   import type {
     ApplicationTheme,
     ResolvedApplicationTheme,
   } from "../types/types";
   
   function resolveInitialApplicationTheme(): ApplicationTheme {
     return readStoredApplicationTheme() ?? getDefaultApplicationTheme();
   }
   
   /**
    * Рендерит UI-блок `Application Theme Provider` в составе общей theme-инфраструктуры клиента.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function ApplicationThemeProvider({children}: PropsWithChildren) {
     const [theme, setThemeState] = useState<ApplicationTheme>(
       resolveInitialApplicationTheme,
     );
     const [systemTheme, setSystemTheme] = useState<ResolvedApplicationTheme>(
       getSystemResolvedApplicationTheme,
     );
   
     const resolvedTheme = useMemo(
       () => resolveApplicationTheme(theme, systemTheme),
       [systemTheme, theme],
     );
   
     const setTheme = useCallback((nextTheme: ApplicationTheme) => {
       setThemeState(nextTheme);
     }, []);
   
     useEffect(() => {
       if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
         return undefined;
       }
   
       const mediaQuery = window.matchMedia(APPLICATION_THEME_SYSTEM_MEDIA_QUERY);
       const handleColorSchemeChange = () => {
         setSystemTheme(mediaQuery.matches ? "dark" : "light");
       };
   
       handleColorSchemeChange();
   
       mediaQuery.addEventListener("change", handleColorSchemeChange);
       return () =>
         mediaQuery.removeEventListener("change", handleColorSchemeChange);
     }, []);
   
     useEffect(() => {
       writeStoredApplicationTheme(theme);
     }, [theme]);
   
     useEffect(() => {
       applyResolvedApplicationThemeToDocument(resolvedTheme);
     }, [resolvedTheme]);
   
     const contextValue = useMemo(
       () => ({
         theme,
         resolvedTheme,
         setTheme,
       }),
       [resolvedTheme, setTheme, theme],
     );
   
     return (
       <ApplicationThemeContext.Provider value={contextValue}>
         {children}
       </ApplicationThemeContext.Provider>
     );
   }