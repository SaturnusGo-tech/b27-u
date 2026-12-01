export type ApplicationShellSettingsRootPanel =
  | "analysis"
  | "application"
  | null;

export type ApplicationShellSettingsDetailPanel =
  | "requirements"
  | "interface"
  | "language"
  | null;

export interface UseApplicationShellSettingsParams {
  isCreatePage: boolean;
}
