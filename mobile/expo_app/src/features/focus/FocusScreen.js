import { useEffect, useMemo, useState } from "react";
import { ScrollView } from "react-native";
import InlineMessage from "../../components/InlineMessage";
import PageHeader from "../../components/PageHeader";
import { DEFAULT_FOCUS_LABEL } from "../../core/constants";
import { layout } from "../../theme";
import { resolveStoredFocusDraft } from "../../utils/focus";
import { createId } from "../../utils/ids";
import FocusSessionSummary from "./components/FocusSessionSummary";
import FocusTimerCard from "./components/FocusTimerCard";

function buildInterruptedMinutes(plannedMinutes, remainingSeconds) {
  return Math.max(1, plannedMinutes - Math.floor(remainingSeconds / 60));
}

export default function FocusScreen({ sessions, onAddFocus, focusDraft, setFocusDraft, defaultFocusMinutes }) {
  const restored = useMemo(() => resolveStoredFocusDraft(focusDraft, defaultFocusMinutes), [focusDraft, defaultFocusMinutes]);

  const [label, setLabel] = useState(restored.label);
  const [sessionMinutes, setSessionMinutes] = useState(restored.sessionMinutes);
  const [customMinutes, setCustomMinutes] = useState("");
  const [customError, setCustomError] = useState("");
  const [running, setRunning] = useState(restored.running);
  const [remainingSeconds, setRemainingSeconds] = useState(restored.remainingSeconds);
  const [pendingResult, setPendingResult] = useState(restored.pendingResult);
  const [feedback, setFeedback] = useState(restored.restoredFromStorage ? { tone: "info", title: "Saved focus state restored", message: "You can resume, reset, save, or discard the session you left earlier." } : null);

  useEffect(() => {
    if (!running || pendingResult) {
      return undefined;
    }
    const interval = setInterval(() => {
      setRemainingSeconds((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [running, pendingResult]);

  useEffect(() => {
    if (remainingSeconds > 0 || pendingResult) {
      return;
    }
    setRunning(false);
    setPendingResult({ status: "Completed", completedMinutes: sessionMinutes, plannedMinutes: sessionMinutes });
  }, [pendingResult, remainingSeconds, sessionMinutes]);

  useEffect(() => {
    const hasProgress = pendingResult || running || remainingSeconds < sessionMinutes * 60;
    if (!hasProgress) {
      setFocusDraft(null);
      return;
    }
    setFocusDraft({
      label,
      sessionMinutes,
      remainingSeconds,
      running,
      pendingResult,
      lastUpdatedAt: new Date().toISOString(),
    });
  }, [label, pendingResult, remainingSeconds, running, sessionMinutes, setFocusDraft]);

  function resetTimer(nextMinutes = sessionMinutes) {
    setRunning(false);
    setPendingResult(null);
    setRemainingSeconds(nextMinutes * 60);
  }

  function applyPreset(minutes) {
    if (running || pendingResult) {
      return;
    }
    setSessionMinutes(minutes);
    setCustomMinutes("");
    setCustomError("");
    resetTimer(minutes);
  }

  function applyCustomDuration() {
    if (running || pendingResult) {
      return;
    }
    const parsed = Number(customMinutes);
    if (!parsed || parsed < 5 || parsed > 180) {
      setCustomError("Enter a custom duration between 5 and 180 minutes.");
      return;
    }
    setCustomError("");
    setSessionMinutes(parsed);
    resetTimer(parsed);
    setFeedback({ tone: "success", title: "Custom duration applied", message: `Focus timer set to ${parsed} minutes.` });
  }

  function savePendingResult() {
    if (!pendingResult) {
      return;
    }
    onAddFocus({
      id: createId("focus"),
      label: label.trim() || DEFAULT_FOCUS_LABEL,
      plannedMinutes: pendingResult.plannedMinutes,
      completedMinutes: pendingResult.completedMinutes,
      status: pendingResult.status,
      createdAt: new Date().toISOString(),
    });
    setFeedback({
      tone: "success",
      title: pendingResult.status === "Completed" ? "Focus session saved" : "Interrupted session saved",
      message: pendingResult.status === "Completed" ? "Completed session added to your local history." : "Interrupted session added to your local history.",
    });
    setLabel(DEFAULT_FOCUS_LABEL);
    setSessionMinutes(defaultFocusMinutes);
    resetTimer(defaultFocusMinutes);
  }

  function discardPendingResult() {
    setPendingResult(null);
    setLabel(DEFAULT_FOCUS_LABEL);
    setSessionMinutes(defaultFocusMinutes);
    resetTimer(defaultFocusMinutes);
    setFeedback({ tone: "info", title: "Session discarded", message: "The pending session was cleared without saving." });
  }

  function endSession() {
    setRunning(false);
    setPendingResult({ status: "Interrupted", completedMinutes: buildInterruptedMinutes(sessionMinutes, remainingSeconds), plannedMinutes: sessionMinutes });
  }

  const hasProgress = remainingSeconds < sessionMinutes * 60;
  const isPaused = !running && hasProgress && !pendingResult;
  const currentState = pendingResult ? (pendingResult.status === "Completed" ? "completed" : "review") : running ? "running" : isPaused ? "paused" : "ready";
  const completedCount = sessions.filter((entry) => entry.status === "Completed").length;
  const interruptedCount = sessions.filter((entry) => entry.status === "Interrupted").length;

  return (
    <ScrollView contentContainerStyle={{ padding: layout.pagePadding, paddingBottom: 120 }}>
      <PageHeader eyebrow="Focus" title="Run one clear session." description="Save completed or interrupted timer sessions. Nothing is auto-saved without your choice." />
      {feedback ? <InlineMessage tone={feedback.tone} title={feedback.title} message={feedback.message} /> : null}

      <FocusTimerCard
        currentState={currentState}
        label={label}
        sessionMinutes={sessionMinutes}
        customMinutes={customMinutes}
        customError={customError}
        remainingSeconds={remainingSeconds}
        pendingResult={pendingResult}
        onChangeLabel={setLabel}
        onChangeCustomMinutes={setCustomMinutes}
        onApplyPreset={applyPreset}
        onApplyCustomDuration={applyCustomDuration}
        onStart={() => setRunning(true)}
        onPause={() => setRunning(false)}
        onResume={() => setRunning(true)}
        onReset={() => resetTimer()}
        onEndSession={endSession}
        onSavePendingResult={savePendingResult}
        onDiscardPendingResult={discardPendingResult}
      />

      <FocusSessionSummary completedCount={completedCount} interruptedCount={interruptedCount} />
    </ScrollView>
  );
}
