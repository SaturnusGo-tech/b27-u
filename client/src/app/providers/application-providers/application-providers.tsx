import {QueryClientProvider} from "@tanstack/react-query";
import {
  ThemeProvider,
  ToasterComponent,
  ToasterProvider,
} from "@gravity-ui/uikit";
import {toaster} from "@gravity-ui/uikit/toaster-singleton";

import {ApplicationRouter} from "@/app/router";
import {ApplicationErrorBoundary} from "@/app/providers/application-error-boundary/application-error-boundary";
import {queryClient} from "@/shared/config/query-client/query-client";
import {ApplicationI18nProvider} from "@/shared/i18n";
import {
  ApplicationThemeProvider,
  useApplicationTheme,
} from "@/shared/theme/application-theme";

function ApplicationGravityProviders() {
  const {resolvedTheme} = useApplicationTheme();

  return (
    <ThemeProvider theme={resolvedTheme}>
      <ToasterProvider toaster={toaster}>
        <QueryClientProvider client={queryClient}>
          <ApplicationErrorBoundary>
            <ApplicationRouter />
          </ApplicationErrorBoundary>
          <ToasterComponent />
        </QueryClientProvider>
      </ToasterProvider>
    </ThemeProvider>
  );
}

/**
 * Рендерит UI-блок `Application Providers` в составе корневых провайдеров приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationProviders() {
  return (
    <ApplicationThemeProvider>
      <ApplicationI18nProvider>
        <ApplicationGravityProviders />
      </ApplicationI18nProvider>
    </ApplicationThemeProvider>
  );
}
