import {useEffect, useState} from "react";

import {
  ANALYSIS_SESSION_TOPBAR_OVERFLOW_SLOT_ID,
  ANALYSIS_SESSION_TOPBAR_PROGRESS_SLOT_ID,
} from "../constants/analysis-session-topbar-progress-slot.constants";

type AnalysisSessionTopbarSlotRoots = Readonly<{
  progressSlotRoot: HTMLElement | null;
  overflowSlotRoot: HTMLElement | null;
}>;

export function useAnalysisSessionTopbarProgressSlotRoot(): AnalysisSessionTopbarSlotRoots {
  const [slotRoots, setSlotRoots] = useState<AnalysisSessionTopbarSlotRoots>({
    progressSlotRoot: null,
    overflowSlotRoot: null,
  });

  useEffect(() => {
    setSlotRoots({
      progressSlotRoot: document.getElementById(ANALYSIS_SESSION_TOPBAR_PROGRESS_SLOT_ID),
      overflowSlotRoot: document.getElementById(ANALYSIS_SESSION_TOPBAR_OVERFLOW_SLOT_ID),
    });

    return () => {
      setSlotRoots({progressSlotRoot: null, overflowSlotRoot: null});
    };
  }, []);

  return slotRoots;
}
