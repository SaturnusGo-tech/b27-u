import {ExclamationShape} from "@gravity-ui/icons";
import {Button, Icon, Text} from "@gravity-ui/uikit";

/**
 * Рендерит UI-блок `Error State` в составе общих UI-состояний приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ErrorState(props: Readonly<{
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}>) {
  return (
    <div className="sova-error-state" role="alert">
      <span className="sova-error-state__icon" aria-hidden="true">
        <Icon data={ExclamationShape} size={44} />
      </span>

      <div className="sova-error-state__copy">
        <Text
          as="h2"
          variant="header-1"
          className="sova-error-state__title"
        >
          {props.title ?? "Не удалось загрузить данные"}
        </Text>

        <Text
          as="p"
          variant="body-1"
          color="secondary"
          className="sova-error-state__message"
        >
          {props.message}
        </Text>
      </div>

      {props.actionLabel && props.onAction ? (
        <Button
          view="normal"
          size="l"
          className="sova-error-state__action"
          onClick={props.onAction}
        >
          {props.actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
