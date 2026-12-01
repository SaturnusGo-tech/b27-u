import {useCallback} from "react";
import {useLocation} from "wouter";

/**
 * Собирает состояние, запросы и обработчики для глобального application shell.
 * Инкапсулирует состояние и побочные эффекты, чтобы визуальный слой оставался декларативным.
 */
export function useNotFoundScreenController() {
  const [, navigate] = useLocation();

  const handleGoHome = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return {handleGoHome};
}
