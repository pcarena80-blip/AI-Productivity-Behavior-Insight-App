import { dayKey } from "./date";
import { hasStoredFocusProgress } from "./focus";

function parseReminderTime(value) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value?.trim?.() ?? "");
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) {
    return null;
  }
  return { hours, minutes };
}

function isReminderTimePassed(reminderTime, now = new Date()) {
  const parsed = parseReminderTime(reminderTime);
  if (!parsed) {
    return false;
  }
  return now.getHours() > parsed.hours || (now.getHours() === parsed.hours && now.getMinutes() >= parsed.minutes);
}

export function buildHomeReminders({ state, snapshot, now = new Date() }) {
  const reminders = [];
  const { settings } = state;

  if (hasStoredFocusProgress(state.focusDraft)) {
    reminders.push({
      key: "resume-focus",
      tone: "info",
      title: "Resume your saved focus session",
      message: "You already have a focus session in progress or paused. Open Focus to continue or discard it.",
      actionLabel: "Open Focus",
      target: "focus",
    });
  }

  if (settings.activityReminderEnabled && isReminderTimePassed(settings.reminderTime, now) && snapshot.totalUsageEntryCountToday === 0) {
    reminders.push({
      key: "activity-reminder",
      tone: "warning",
      title: "Daily log reminder",
      message: `You have not saved an activity entry yet today. This reminder appears when you open the app after ${settings.reminderTime}.`,
      actionLabel: "Add activity",
      target: "log",
    });
  }

  if (settings.sleepReminderEnabled && isReminderTimePassed(settings.reminderTime, now) && (!snapshot.latestSleepEntry || dayKey(snapshot.latestSleepEntry.createdAt) !== dayKey(now))) {
    reminders.push({
      key: "sleep-reminder",
      tone: "info",
      title: "Sleep entry reminder",
      message: `No sleep entry has been saved today. Add bedtime and wake time when you are ready.`,
      actionLabel: "Add sleep",
      target: "log-sleep",
    });
  }

  return reminders;
}
