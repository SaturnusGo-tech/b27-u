import {createContext} from "react";

import type {ApplicationI18nContextValue} from "../types/types";

export const ApplicationI18nContext =
  createContext<ApplicationI18nContextValue | null>(null);
