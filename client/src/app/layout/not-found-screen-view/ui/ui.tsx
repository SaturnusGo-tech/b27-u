import {Alert, Button, Card} from "@gravity-ui/uikit";

import {NOT_FOUND_SCREEN_LABELS} from "@/app/layout/not-found-screen-config";
import type {NotFoundScreenViewProps} from "../types/types";

/**
 * Рендерит UI-блок `Not Found Screen View` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function NotFoundScreenView({onGoHome}: NotFoundScreenViewProps) {
  return (
    <Card type="container" view="outlined" size="l" className="sova-empty-card">
      <Alert
        theme="warning"
        view="outlined"
        title={NOT_FOUND_SCREEN_LABELS.title}
        message={NOT_FOUND_SCREEN_LABELS.message}
      />
      <div className="sova-inline-actions">
        <Button view="action" size="l" onClick={onGoHome}>
          {NOT_FOUND_SCREEN_LABELS.homeAction}
        </Button>
      </div>
    </Card>
  );
}
