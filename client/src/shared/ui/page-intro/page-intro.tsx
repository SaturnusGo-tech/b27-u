import type {ReactNode} from "react";

/**
 * Рендерит UI-блок `Page Intro` в составе общих UI-состояний приложения.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function PageIntro(props: Readonly<{
  title: string;
  description: string;
  actions?: ReactNode;
}>) {
  return (
    <section className="sova-page__intro">
      <h1 className="sova-page__title">{props.title}</h1>
      <p className="sova-page__description">{props.description}</p>
      {props.actions ? <div className="sova-inline-actions">{props.actions}</div> : null}
    </section>
  );
}
