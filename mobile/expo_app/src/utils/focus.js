import { DEFAULT_FOCUS_LABEL } from "../core/constants";

export function formatFocusClock(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, "0");
  const seconds = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function hasStoredFocusProgress(focusDraft) {
  if (!focusDraft) {
    return false;
  }
  return Boolean(focusDraft.pendingResult || focusDraft.remainingSeconds < focusDraft.sessionMinutes * 60 || focusDraft.running);
}

export function resolveStoredFocusDraft(focusDraft, defaultFocusMinutes) {
  if (!focusDraft) {
    return {
      label: DEFAULT_FOCUS_LABEL,
      sessionMinutes: defaultFocusMinutes,
      remainingSeconds: defaultFocusMinutes * 60,
      running: false,
      pendingResult: null,
      restoredFromStorage: false,
    };
  }

  let remainingSeconds = focusDraft.remainingSeconds;
  let pendingResult = focusDraft.pendingResult ?? null;
  let running = focusDraft.running;

  if (running && focusDraft.lastUpdatedAt) {
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(focusDraft.lastUpdatedAt).getTime()) / 1000));
    remainingSeconds = Math.max(0, remainingSeconds - elapsedSeconds);
    if (remainingSeconds === 0 && !pendingResult) {
      pendingResult = {
        status: "Completed",
        plannedMinutes: focusDraft.sessionMinutes,
        completedMinutes: focusDraft.sessionMinutes,
      };
      running = false;
    }
  }

  return {
    label: focusDraft.label || DEFAULT_FOCUS_LABEL,
    sessionMinutes: focusDraft.sessionMinutes || defaultFocusMinutes,
    remainingSeconds,
    running: pendingResult ? false : running,
    pendingResult,
    restoredFromStorage: true,
  };
}
