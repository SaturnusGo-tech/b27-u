import {createContext} from "react";

import type {ApplicationThemeContextValue} from "../types/types";

export const ApplicationThemeContext =
  createContext<ApplicationThemeContextValue | null>(null);
