import {Alert, Card} from "@gravity-ui/uikit";

/**
 * Рендерит UI-блок `Empty State` в составе общих UI-состояний приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function EmptyState(props: Readonly<{
  title?: string;
  message: string;
}>) {
  return (
    <Card type="container" view="outlined" size="l">
      <div className="sova-card-content">
        <Alert theme="normal" view="outlined" title={props.title ?? "Пока пусто"} message={props.message} />
      </div>
    </Card>
  );
}
