   import {useCallback, useEffect, useState} from "react";

   import {APPLICATION_SHELL_EVENTS} from "@/app/layout/application-shell-config";
   import type {
     ApplicationShellSettingsDetailPanel,
     ApplicationShellSettingsRootPanel,
     UseApplicationShellSettingsParams,
   } from "../types/types";
   
   /**
    * Собирает состояние, запросы и обработчики для глобального application shell.
    * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
    */
   export function useApplicationShellSettings({
     isCreatePage,
   }: UseApplicationShellSettingsParams) {
     const [rootPanel, setRootPanel] =
       useState<ApplicationShellSettingsRootPanel>(null);
     const [detailPanel, setDetailPanel] =
       useState<ApplicationShellSettingsDetailPanel>(null);
   
     const closeAllSettingsPanels = useCallback(() => {
       setRootPanel(null);
       setDetailPanel(null);
     }, []);
   
     const openAnalysisSettingsIndexPanel = useCallback(() => {
       setRootPanel("analysis");
       setDetailPanel(null);
     }, []);
   
     const openAnalysisRequirementsPanel = useCallback(() => {
       setRootPanel("analysis");
       setDetailPanel("requirements");
     }, []);
   
     const openApplicationSettingsIndexPanel = useCallback(() => {
       setRootPanel("application");
       setDetailPanel(null);
     }, []);
   
     const openApplicationInterfacePanel = useCallback(() => {
       setRootPanel("application");
       setDetailPanel("interface");
     }, []);
   
     const openApplicationLanguagePanel = useCallback(() => {
       setRootPanel("application");
       setDetailPanel("language");
     }, []);
   
     useEffect(() => {
       if (!isCreatePage && rootPanel === "analysis") {
         closeAllSettingsPanels();
       }
     }, [closeAllSettingsPanels, isCreatePage, rootPanel]);
   
     useEffect(() => {
       if (!isCreatePage || typeof window === "undefined") {
         return;
       }
   
       const handleOpenRequirementsConfiguration = () => {
         openAnalysisRequirementsPanel();
       };
   
       window.addEventListener(
         APPLICATION_SHELL_EVENTS.openRequirementsConfiguration,
         handleOpenRequirementsConfiguration,
       );
   
       return () => {
         window.removeEventListener(
           APPLICATION_SHELL_EVENTS.openRequirementsConfiguration,
           handleOpenRequirementsConfiguration,
         );
       };
     }, [isCreatePage, openAnalysisRequirementsPanel]);
   
     const isAnalysisSettingsOpen = rootPanel === "analysis";
     const isApplicationSettingsOpen = rootPanel === "application";
     const isRequirementsPanelOpen =
       isAnalysisSettingsOpen && detailPanel === "requirements";
     const isInterfacePanelOpen =
       isApplicationSettingsOpen && detailPanel === "interface";
     const isLanguagePanelOpen =
       isApplicationSettingsOpen && detailPanel === "language";
   
     return {
       isAnalysisSettingsOpen,
       isApplicationSettingsOpen,
       isRequirementsPanelOpen,
       isInterfacePanelOpen,
       isLanguagePanelOpen,
       closeAllSettingsPanels,
       openAnalysisSettingsIndexPanel,
       openAnalysisRequirementsPanel,
       openApplicationSettingsIndexPanel,
       openApplicationInterfacePanel,
       openApplicationLanguagePanel,
     };
   }