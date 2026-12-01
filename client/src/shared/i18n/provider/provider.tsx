import {configure} from "@gravity-ui/uikit";
import type {PropsWithChildren} from "react";
import {useCallback, useEffect, useMemo, useState} from "react";

import {
  APPLICATION_I18N_DICTIONARIES,
} from "../constants/constants";
import {ApplicationI18nContext} from "../context/context";
import {
  readStoredApplicationLanguage,
  writeStoredApplicationLanguage,
} from "../storage/storage";
import type {ApplicationLanguage} from "../types/types";

export function ApplicationI18nProvider({children}: PropsWithChildren) {
  const [language, setLanguageState] = useState<ApplicationLanguage>(
    readStoredApplicationLanguage,
  );

  const setLanguage = useCallback((nextLanguage: ApplicationLanguage) => {
    setLanguageState(nextLanguage);
  }, []);

  useEffect(() => {
    writeStoredApplicationLanguage(language);
    configure({lang: language});

    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: APPLICATION_I18N_DICTIONARIES[language],
    }),
    [language, setLanguage],
  );

  return (
    <ApplicationI18nContext.Provider value={value}>
      {children}
    </ApplicationI18nContext.Provider>
  );
}
