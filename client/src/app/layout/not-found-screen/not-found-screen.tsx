import {useNotFoundScreenController} from "@/app/layout/not-found-screen-controller";
import {NotFoundScreenView} from "@/app/layout/not-found-screen-view";

/**
 * Рендерит UI-блок `Not Found Screen` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function NotFoundScreen() {
  const {handleGoHome} = useNotFoundScreenController();

  return <NotFoundScreenView onGoHome={handleGoHome} />;
}
