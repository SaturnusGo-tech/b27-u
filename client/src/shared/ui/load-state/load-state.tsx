import {Alert, Card, Spin} from "@gravity-ui/uikit";

/**
 * Рендерит UI-блок `Load State` в составе общих UI-состояний приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function LoadState(props: Readonly<{
  title?: string;
  message: string;
}>) {
  return (
    <Card type="container" view="outlined" size="l">
      <div className="sova-card-content">
        <div className="sova-inline-actions">
          <Spin size="m" />
          <strong>{props.title ?? "Загрузка"}</strong>
        </div>
        <Alert theme="info" view="outlined" message={props.message} />
      </div>
    </Card>
  );
}
