import {useContext} from "react";

import {ApplicationI18nContext} from "../context/context";
import type {ApplicationI18nContextValue} from "../types/types";

export function useApplicationI18n(): ApplicationI18nContextValue {
  const context = useContext(ApplicationI18nContext);

  if (!context) {
    throw new Error(
      "useApplicationI18n must be used within ApplicationI18nProvider",
    );
  }

  return context;
}
