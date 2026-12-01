import {useEffect, useState} from "react";

import {
  REQUIREMENTS_REVIEW_PIN_SLOT_ID,
  REQUIREMENTS_REVIEW_TOPBAR_ACTIONS_SLOT_ID,
} from "../constants/requirements-review-topbar-actions-slot.constants";

type RequirementsReviewTopbarSlotRoots = Readonly<{
  actionsSlotRoot: HTMLElement | null;
  pinSlotRoot: HTMLElement | null;
}>;

/**
 * Собирает DOM-точки для действий экрана review требований в глобальном topbar.
 */
export function useRequirementsReviewTopbarActionsSlotRoot():
  RequirementsReviewTopbarSlotRoots {
  const [slotRoots, setSlotRoots] =
    useState<RequirementsReviewTopbarSlotRoots>({
      actionsSlotRoot: null,
      pinSlotRoot: null,
    });

  useEffect(() => {
    setSlotRoots({
      actionsSlotRoot: document.getElementById(
        REQUIREMENTS_REVIEW_TOPBAR_ACTIONS_SLOT_ID,
      ),
      pinSlotRoot: document.getElementById(REQUIREMENTS_REVIEW_PIN_SLOT_ID),
    });

    return () => {
      setSlotRoots({actionsSlotRoot: null, pinSlotRoot: null});
    };
  }, []);

  return slotRoots;
}
