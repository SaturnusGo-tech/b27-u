import {useApplicationShellInterfaceSettingsPanel} from "./controller";
import {ApplicationShellInterfaceSettingsPanelView} from "./ui/ui";

/**
 * Рендерит UI-блок `Application Shell Interface Settings Panel` в составе глобального application shell.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function ApplicationShellInterfaceSettingsPanel() {
  const model = useApplicationShellInterfaceSettingsPanel();

  return <ApplicationShellInterfaceSettingsPanelView {...model} />;
}
