import {Loader} from "@gravity-ui/uikit";

import {APPLICATION_ROUTE_LOADER_LABELS} from "@/app/router/application-router-config";

/**
 * Рендерит UI-блок `Application Route Loader` в составе клиентского роутинга приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationRouteLoader() {
  return (
    <main
      aria-busy="true"
      aria-label={APPLICATION_ROUTE_LOADER_LABELS.ariaBusyLabel}
      className="application-router-loader"
      role="status"
    >
      <Loader className="application-router-loader__indicator" size="l" />
    </main>
  );
}
