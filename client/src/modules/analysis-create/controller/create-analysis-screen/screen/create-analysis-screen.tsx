import {Loader} from "@gravity-ui/uikit";

import "@/modules/analysis-create/styles/create-analysis-screen/create-analysis-screen.css";
import {CreateAnalysisForm} from "@/modules/analysis-create/ui/create-analysis-form";

import {CREATE_ANALYSIS_SCREEN_COPY} from "../constants/create-analysis-screen.constants";
import {useCreateAnalysisScreenController} from "../hook/create-analysis-screen.hook";

/**
 * Рендерит UI-блок `Analysis Screen` в составе сценария запуска анализа.
 * Сводит экранный orchestration в одном месте и передаёт в UI уже готовое состояние и callbacks.
 */
export function CreateAnalysisScreen() {
  const {formProps, isPending} = useCreateAnalysisScreenController();

  if (isPending) {
    return (
      <section
        aria-busy="true"
        className="sova-page analysis-create-screen analysis-create-screen--loading"
      >
        <div
          aria-label={CREATE_ANALYSIS_SCREEN_COPY.loadingLabel}
          className="analysis-create-screen__loading-state"
          role="status"
        >
          <Loader className="analysis-create-screen__loader" size="l" />
        </div>
      </section>
    );
  }

  return (
    <section className="sova-page analysis-create-screen">
      <CreateAnalysisForm {...formProps} />
    </section>
  );
}
