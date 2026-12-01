import {Component} from "react";
import type {ErrorInfo, PropsWithChildren, ReactNode} from "react";

import {ErrorState} from "@/shared/ui/error-state/error-state";

type ApplicationErrorBoundaryState = Readonly<{
  error: Error | null;
}>;

export class ApplicationErrorBoundary extends Component<
  PropsWithChildren,
  ApplicationErrorBoundaryState
> {
  override state: ApplicationErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: Error): ApplicationErrorBoundaryState {
    return {error};
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error("Упс, кажется Сова упала", error, errorInfo);
    }
  }

  override render(): ReactNode {
    if (this.state.error) {
      return (
        <main className="application-runtime-error">
          <ErrorState
            title="Не удалось запустить Сову"
            message={resolveRuntimeErrorMessage(this.state.error)}
            actionLabel="Перезагрузить"
            onAction={() => window.location.reload()}
          />
        </main>
      );
    }

    return this.props.children;
  }
}

function resolveRuntimeErrorMessage(error: Error): string {
  if (import.meta.env.DEV && error.message) {
    return error.message;
  }

  return "Клиентское приложение упало во время отрисовки. Перезагрузи страницу или открой консоль браузера, чтобы посмотреть техническую причину.";
}
