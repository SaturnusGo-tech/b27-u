import {Text} from "@gravity-ui/uikit";

import {useApplicationI18n} from "@/shared/i18n";

/**
 * Рендерит UI-блок `Analysis Page Header` в составе сценария запуска анализа.
 * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
 */
export function CreateAnalysisPageHeader() {
  const {t} = useApplicationI18n();
  const copy = t.analysisCreate;

  return (
    <header className="analysis-create-form__page-header">
      <Text as="h1" variant="display-1">
        {copy.pageTitle}
      </Text>

      <Text as="p" variant="body-2" color="secondary">
        {copy.pageDescription}
      </Text>
    </header>
  );
}
