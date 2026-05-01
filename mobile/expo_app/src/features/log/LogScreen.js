import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import InlineMessage from "../../components/InlineMessage";
import PageHeader from "../../components/PageHeader";
import SegmentedControl from "../../components/SegmentedControl";
import { LOG_SECTIONS } from "../../core/constants";
import { layout } from "../../theme";
import { createId } from "../../utils/ids";
import { computeSleepHours, computeTypingMetrics } from "../../utils/metrics";
import LogHistorySection from "./components/LogHistorySection";
import SleepLogSection from "./components/SleepLogSection";
import TypingLogSection from "./components/TypingLogSection";
import UsageLogSection from "./components/UsageLogSection";

export default function LogScreen({ state, usageActions, sleepActions, typingActions, initialSection = "usage" }) {
  const [section, setSection] = useState(initialSection);
  const [usageDraft, setUsageDraft] = useState({ appName: "", minutes: "", category: "Work", tone: "productive" });
  const [usageErrors, setUsageErrors] = useState({});
  const [editingUsageId, setEditingUsageId] = useState(null);
  const [sleepDraft, setSleepDraft] = useState({ sleepStart: "23:30", sleepEnd: "07:30" });
  const [sleepErrors, setSleepErrors] = useState({});
  const [editingSleepId, setEditingSleepId] = useState(null);
  const [typingDraft, setTypingDraft] = useState("");
  const [typingStartedAt, setTypingStartedAt] = useState(null);
  const [typingError, setTypingError] = useState("");
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const liveTyping = typingDraft && typingStartedAt ? computeTypingMetrics(typingDraft, typingStartedAt, Date.now()) : null;

  function resetUsageForm() {
    setUsageDraft({ appName: "", minutes: "", category: "Work", tone: "productive" });
    setUsageErrors({});
    setEditingUsageId(null);
  }

  function resetSleepForm() {
    setSleepDraft({ sleepStart: "23:30", sleepEnd: "07:30" });
    setSleepErrors({});
    setEditingSleepId(null);
  }

  function resetTypingForm() {
    setTypingDraft("");
    setTypingStartedAt(null);
    setTypingError("");
  }

  function updateUsageDraft(partial) {
    setUsageDraft((current) => ({ ...current, ...partial }));
  }

  function updateSleepDraft(partial) {
    setSleepDraft((current) => ({ ...current, ...partial }));
  }

  function showFeedback(tone, title, message) {
    setFeedback({ tone, title, message });
  }

  function handleUsageSave() {
    const nextErrors = {};
    const parsedMinutes = Number(usageDraft.minutes);
    if (!usageDraft.appName.trim()) {
      nextErrors.appName = "Enter an app name.";
    }
    if (!parsedMinutes || parsedMinutes < 1) {
      nextErrors.minutes = "Enter minutes greater than 0.";
    }
    setUsageErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      return;
    }

    const payload = {
      appName: usageDraft.appName.trim(),
      minutes: parsedMinutes,
      category: usageDraft.category,
      tone: usageDraft.tone,
    };

    if (editingUsageId) {
      usageActions.update(editingUsageId, payload);
      showFeedback("success", "Activity updated", "Your manual activity entry was updated.");
    } else {
      usageActions.add({ id: createId("usage"), ...payload, createdAt: new Date().toISOString() });
      showFeedback("success", "Activity saved", "Your manual activity entry was saved.");
    }
    resetUsageForm();
  }

  function startEditingUsage(entry) {
    setSection("usage");
    setEditingUsageId(entry.id);
    setUsageDraft({ appName: entry.appName, minutes: String(entry.minutes), category: entry.category, tone: entry.tone });
    setUsageErrors({});
  }

  function handleUsageDelete(id) {
    usageActions.remove(id);
    if (editingUsageId === id) {
      resetUsageForm();
    }
    showFeedback("success", "Activity deleted", "Use Undo above to restore it if needed.");
  }

  function handleSleepSave() {
    const nextErrors = {};
    const hours = computeSleepHours(sleepDraft.sleepStart, sleepDraft.sleepEnd);
    if (!sleepDraft.sleepStart.trim()) {
      nextErrors.sleepStart = "Enter a bedtime like 23:30.";
    }
    if (!sleepDraft.sleepEnd.trim()) {
      nextErrors.sleepEnd = "Enter a wake time like 07:30.";
    }
    if (!hours) {
      nextErrors.sleepEnd = "Use 24-hour time like 23:30 and 07:30.";
    }
    setSleepErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      return;
    }

    const payload = { sleepStart: sleepDraft.sleepStart.trim(), sleepEnd: sleepDraft.sleepEnd.trim(), hours };

    if (editingSleepId) {
      sleepActions.update(editingSleepId, payload);
      showFeedback("success", "Sleep entry updated", "Your sleep entry was updated.");
    } else {
      sleepActions.add({ id: createId("sleep"), ...payload, createdAt: new Date().toISOString() });
      showFeedback("success", "Sleep entry saved", `Calculated ${hours} hours from your manual entry.`);
    }
    resetSleepForm();
  }

  function startEditingSleep(entry) {
    setSection("sleep");
    setEditingSleepId(entry.id);
    setSleepDraft({ sleepStart: entry.sleepStart, sleepEnd: entry.sleepEnd });
    setSleepErrors({});
  }

  function handleSleepDelete(id) {
    sleepActions.remove(id);
    if (editingSleepId === id) {
      resetSleepForm();
    }
    showFeedback("success", "Sleep entry deleted", "Use Undo above to restore it if needed.");
  }

  function handleTypingChange(text) {
    if (!text.length) {
      setTypingStartedAt(null);
      setTypingDraft("");
      return;
    }
    if (!typingStartedAt) {
      setTypingStartedAt(Date.now());
    }
    setTypingDraft(text);
    setTypingError("");
  }

  function handleTypingSave() {
    if (!typingStartedAt || !typingDraft.trim()) {
      setTypingError("Type a short sample before saving.");
      return;
    }
    const metrics = computeTypingMetrics(typingDraft, typingStartedAt, Date.now());
    if (metrics.words < 3) {
      setTypingError("Type at least 3 words so the sample is meaningful.");
      return;
    }
    typingActions.add({ id: createId("typing"), ...metrics, createdAt: new Date().toISOString() });
    showFeedback("success", "Typing sample saved", `Saved ${metrics.wpm} WPM from this in-app sample.`);
    resetTypingForm();
  }

  function handleTypingDelete(id) {
    typingActions.remove(id);
    showFeedback("success", "Typing sample deleted", "Use Undo above to restore it if needed.");
  }

  return (
    <ScrollView contentContainerStyle={{ padding: layout.pagePadding, paddingBottom: 120 }}>
      <PageHeader eyebrow="Log" title="Add a real entry." description="Choose one input type at a time and save only what actually happened." />
      <SegmentedControl segments={LOG_SECTIONS} value={section} onChange={setSection} />
      {feedback ? <InlineMessage tone={feedback.tone} title={feedback.title} message={feedback.message} /> : null}

      {section === "usage" ? <UsageLogSection draft={usageDraft} errors={usageErrors} editingId={editingUsageId} onChangeDraft={updateUsageDraft} onSave={handleUsageSave} onCancel={resetUsageForm} /> : null}
      {section === "sleep" ? <SleepLogSection draft={sleepDraft} errors={sleepErrors} editingId={editingSleepId} onChangeDraft={updateSleepDraft} onSave={handleSleepSave} onCancel={resetSleepForm} /> : null}
      {section === "typing" ? <TypingLogSection typingDraft={typingDraft} liveTyping={liveTyping} typingError={typingError} onChange={handleTypingChange} onSave={handleTypingSave} /> : null}

      <LogHistorySection
        section={section}
        usageEntries={state.usageEntries}
        sleepEntries={state.sleepEntries}
        typingEntries={state.typingEntries}
        onEditUsage={startEditingUsage}
        onDeleteUsage={handleUsageDelete}
        onEditSleep={startEditingSleep}
        onDeleteSleep={handleSleepDelete}
        onDeleteTyping={handleTypingDelete}
      />
    </ScrollView>
  );
}
