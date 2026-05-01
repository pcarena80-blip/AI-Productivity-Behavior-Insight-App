import { ScrollView } from "react-native";
import AppButton from "../../components/AppButton";
import InlineMessage from "../../components/InlineMessage";
import PageHeader from "../../components/PageHeader";
import { layout } from "../../theme";
import { buildDailyInsight, buildTodaySnapshot } from "../../utils/metrics";
import { buildHomeReminders } from "../../utils/reminders";
import { formatFocusClock, hasStoredFocusProgress, resolveStoredFocusDraft } from "../../utils/focus";
import HomeHero from "./components/HomeHero";
import HomeInsightCard from "./components/HomeInsightCard";
import HomeMetricSection from "./components/HomeMetricSection";
import HomeRecentActivitySection from "./components/HomeRecentActivitySection";

export default function HomeScreen({ state, onNavigate, onOpenSettings }) {
  const snapshot = buildTodaySnapshot(state);
  const dailyInsight = buildDailyInsight(snapshot);
  const reminders = buildHomeReminders({ state, snapshot });
  const hasSavedFocusDraft = hasStoredFocusProgress(state.focusDraft);
  const resolvedFocusDraft = hasSavedFocusDraft ? resolveStoredFocusDraft(state.focusDraft, state.settings.defaultFocusMinutes) : null;

  const cards = [
    {
      title: "Productive today",
      value: snapshot.productiveEntryCount ? `${snapshot.productiveMinutes}m` : "No entries",
      detail: snapshot.productiveEntryCount ? `Today - ${snapshot.productiveEntryCount} manual ${snapshot.productiveEntryCount === 1 ? "entry" : "entries"} you marked productive.` : "Add an activity entry to populate this card.",
      footnote: "Source: manual activity entries marked productive. Range: today.",
      tone: "positive",
    },
    {
      title: "Distracting today",
      value: snapshot.distractingEntryCount ? `${snapshot.distractingMinutes}m` : "No entries",
      detail: snapshot.distractingEntryCount ? `Today - ${snapshot.distractingEntryCount} manual ${snapshot.distractingEntryCount === 1 ? "entry" : "entries"} you marked distracting.` : "No distracting time has been logged today.",
      footnote: "Source: manual activity entries marked distracting. Range: today.",
      tone: "warning",
    },
    {
      title: "Last sleep entry",
      value: snapshot.latestSleepEntry ? `${snapshot.latestSleepEntry.hours}h` : "No sleep",
      detail: snapshot.latestSleepEntry ? `Latest saved night - ${snapshot.latestSleepEntry.sleepStart} to ${snapshot.latestSleepEntry.sleepEnd}.` : "Add last night's sleep to show recent recovery context.",
      footnote: "Source: manual sleep entry. Range: latest saved night only.",
      tone: "neutral",
    },
    {
      title: "Latest typing sample",
      value: snapshot.latestTypingEntry ? `${snapshot.latestTypingEntry.wpm} WPM` : "No sample",
      detail: snapshot.latestTypingEntry ? `Latest sample - ${snapshot.latestTypingEntry.words} words in ${snapshot.latestTypingEntry.seconds} seconds.` : "Save a short in-app sample to compare pace over time.",
      footnote: "Source: saved in-app typing metrics only. Range: latest sample.",
      tone: "neutral",
    },
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: layout.pagePadding, paddingBottom: 120 }}>
      <PageHeader
        eyebrow="Home"
        title="Today"
        description="Your daily view, based only on entries saved in the app."
        action={<AppButton label="Settings" onPress={onOpenSettings} variant="text" accessibilityHint="Open settings and local data preferences" />}
      />

      {hasSavedFocusDraft ? (
        <InlineMessage
          tone="info"
          title="Saved focus session"
          message={`A focus session is still available to resume. Remaining time: ${formatFocusClock(resolvedFocusDraft?.remainingSeconds ?? 0)}.`}
          actionLabel="Open Focus"
          onAction={() => onNavigate("focus")}
        />
      ) : null}

      {reminders.filter((item) => item.key !== "resume-focus").map((item) => (
        <InlineMessage key={item.key} tone={item.tone} title={item.title} message={item.message} actionLabel={item.actionLabel} onAction={() => onNavigate(item.target)} />
      ))}

      <HomeHero snapshot={snapshot} hasSavedFocusDraft={hasSavedFocusDraft} onStartFocus={() => onNavigate("focus")} onAddActivity={() => onNavigate("log")} onOpenWeekly={() => onNavigate("weekly")} />
      <HomeInsightCard insight={dailyInsight} />
      <HomeMetricSection cards={cards} />
      <HomeRecentActivitySection entries={snapshot.recentUsageEntries} onAddActivity={() => onNavigate("log")} />
    </ScrollView>
  );
}
