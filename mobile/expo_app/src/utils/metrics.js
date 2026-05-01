import { buildTrailingDays, dayKey, formatDateRange, formatShortDate, formatWeekdayLabel } from "./date";
import { formatCountLabel } from "./text";

export function average(values) {
  if (!values.length) {
    return 0;
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function parseClock(clockText) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clockText.trim());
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

export function computeSleepHours(startText, endText) {
  const start = parseClock(startText);
  const end = parseClock(endText);
  if (!start || !end) {
    return null;
  }

  let startMinutes = start.hours * 60 + start.minutes;
  let endMinutes = end.hours * 60 + end.minutes;
  if (endMinutes <= startMinutes) {
    endMinutes += 24 * 60;
  }
  return Number(((endMinutes - startMinutes) / 60).toFixed(1));
}

export function computeTypingMetrics(text, startedAt, endedAt) {
  const cleaned = text.trim();
  const words = cleaned ? cleaned.split(/\s+/).length : 0;
  const seconds = Math.max(1, Math.round((endedAt - startedAt) / 1000));
  const minutes = seconds / 60;
  const wpm = words > 0 ? Number((words / minutes).toFixed(1)) : 0;
  return { words, seconds, wpm };
}

export function buildTodaySnapshot(state, currentDate = new Date()) {
  const today = dayKey(currentDate);
  const todayUsage = state.usageEntries.filter((entry) => dayKey(entry.createdAt) === today);
  const productiveEntries = todayUsage.filter((entry) => entry.tone === "productive");
  const distractingEntries = todayUsage.filter((entry) => entry.tone === "distracting");
  const productiveMinutes = productiveEntries.reduce((sum, entry) => sum + entry.minutes, 0);
  const distractingMinutes = distractingEntries.reduce((sum, entry) => sum + entry.minutes, 0);
  const focusCompletedCount = state.focusSessions.filter((entry) => entry.status === "Completed" && dayKey(entry.createdAt) === today).length;

  return {
    todayKey: today,
    productiveMinutes,
    productiveEntryCount: productiveEntries.length,
    distractingMinutes,
    distractingEntryCount: distractingEntries.length,
    totalUsageEntryCountToday: todayUsage.length,
    focusCompletedCount,
    latestSleepEntry: state.sleepEntries[0] ?? null,
    latestTypingEntry: state.typingEntries[0] ?? null,
    recentUsageEntries: state.usageEntries.slice(0, 4),
  };
}

export function buildDailyInsight(snapshot) {
  if (!snapshot.totalUsageEntryCountToday && !snapshot.focusCompletedCount) {
    return {
      tone: "neutral",
      title: "Start with one entry",
      body: "Add an activity or start a focus session to build today's summary.",
    };
  }

  if (snapshot.focusCompletedCount > 0) {
    return {
      tone: "positive",
      title: "Focus progress",
      body: `You completed ${formatCountLabel(snapshot.focusCompletedCount, "focus session")} today.`,
    };
  }

  if (snapshot.productiveMinutes > snapshot.distractingMinutes) {
    return {
      tone: "positive",
      title: "Today's balance",
      body: "More of your logged time today is marked productive by you.",
    };
  }

  if (snapshot.distractingMinutes > snapshot.productiveMinutes) {
    return {
      tone: "warning",
      title: "Today's balance",
      body: "More of your logged time today is marked distracting so far.",
    };
  }

  return {
    tone: "neutral",
    title: "Today's summary",
    body: "Keep logging entries to make today's view more useful.",
  };
}

export function buildWeeklySummary(state, anchorDate = new Date()) {
  const dates = buildTrailingDays(anchorDate, 7);
  const days = dates.map((date) => ({
    key: dayKey(date),
    label: formatWeekdayLabel(date),
    dateLabel: formatShortDate(date),
    productiveMinutes: 0,
    distractingMinutes: 0,
    productiveEntryCount: 0,
    distractingEntryCount: 0,
    focusCompleted: 0,
    sleepHours: null,
    sleepEntryCount: 0,
    typingWpm: null,
    typingEntryCount: 0,
  }));

  for (const entry of state.usageEntries) {
    const found = days.find((day) => day.key === dayKey(entry.createdAt));
    if (!found) {
      continue;
    }
    if (entry.tone === "productive") {
      found.productiveMinutes += entry.minutes;
      found.productiveEntryCount += 1;
    } else {
      found.distractingMinutes += entry.minutes;
      found.distractingEntryCount += 1;
    }
  }

  for (const entry of state.focusSessions) {
    const found = days.find((day) => day.key === dayKey(entry.createdAt));
    if (!found) {
      continue;
    }
    if (entry.status === "Completed") {
      found.focusCompleted += 1;
    }
  }

  for (const entry of state.sleepEntries) {
    const found = days.find((day) => day.key === dayKey(entry.createdAt));
    if (!found) {
      continue;
    }
    found.sleepHours = entry.hours;
    found.sleepEntryCount += 1;
  }

  for (const entry of state.typingEntries) {
    const found = days.find((day) => day.key === dayKey(entry.createdAt));
    if (!found) {
      continue;
    }
    found.typingWpm = entry.wpm;
    found.typingEntryCount += 1;
  }

  const productiveTotal = days.reduce((sum, day) => sum + day.productiveMinutes, 0);
  const distractingTotal = days.reduce((sum, day) => sum + day.distractingMinutes, 0);
  const focusTotal = days.reduce((sum, day) => sum + day.focusCompleted, 0);
  const usageEntryCount = days.reduce((sum, day) => sum + day.productiveEntryCount + day.distractingEntryCount, 0);
  const sleepEntryCount = days.reduce((sum, day) => sum + day.sleepEntryCount, 0);
  const typingEntryCount = days.reduce((sum, day) => sum + day.typingEntryCount, 0);
  const loggedDayCount = days.filter((day) => day.productiveEntryCount || day.distractingEntryCount || day.focusCompleted || day.sleepEntryCount || day.typingEntryCount).length;
  const avgSleep = average(days.filter((day) => day.sleepHours !== null).map((day) => day.sleepHours));
  const avgTyping = average(days.filter((day) => day.typingWpm !== null).map((day) => day.typingWpm));
  const productivityRatio = productiveTotal + distractingTotal > 0 ? productiveTotal / (productiveTotal + distractingTotal) : 0;
  const mostProductiveDay = days.reduce((best, day) => (day.productiveMinutes > best.productiveMinutes ? day : best), days[0]);

  const notes = [];
  if (!usageEntryCount && !focusTotal && !sleepEntryCount && !typingEntryCount) {
    notes.push("No data saved in this 7-day range yet.");
  }
  if (mostProductiveDay.productiveMinutes > 0) {
    notes.push(`${mostProductiveDay.label} had the most productive time in this range.`);
  }
  if (sleepEntryCount > 0 && sleepEntryCount < 4) {
    notes.push(`Average sleep is based on ${formatCountLabel(sleepEntryCount, "logged night")} only.`);
  }
  if (usageEntryCount > 0 && productivityRatio < 0.5) {
    notes.push("More of your logged activity time is marked distracting than productive.");
  }
  if (focusTotal === 0 && usageEntryCount > 0) {
    notes.push("You logged activity this week but have not completed a focus session yet.");
  }
  if (!notes.length) {
    notes.push("Your saved entries give you a complete weekly snapshot.");
  }

  const summaryCards = [
    {
      title: "Productive time",
      value: usageEntryCount ? `${productiveTotal}m` : "No entries",
      detail: usageEntryCount ? `${usageEntryCount} manual activity entries in this range` : "Log activity to populate this card.",
      footnote: "Source: manual activity logs saved on this device.",
      tone: "positive",
    },
    {
      title: "Average sleep",
      value: sleepEntryCount ? `${avgSleep.toFixed(1)}h` : "No nights",
      detail: sleepEntryCount ? `Based on ${formatCountLabel(sleepEntryCount, "logged night")}` : "Add sleep entries to see a weekly average.",
      footnote: "Source: manual sleep entries in this 7-day range.",
      tone: sleepEntryCount ? "neutral" : "warning",
    },
    {
      title: "Focus sessions",
      value: `${focusTotal}`,
      detail: focusTotal ? `${formatCountLabel(focusTotal, "completed session")}` : "No completed sessions in this range.",
      footnote: "Source: in-app focus timer sessions only.",
      tone: focusTotal ? "positive" : "warning",
    },
    {
      title: "Typing samples",
      value: typingEntryCount ? `${avgTyping.toFixed(1)} WPM` : "No samples",
      detail: typingEntryCount ? `Based on ${formatCountLabel(typingEntryCount, "saved sample")}` : "Save a typing sample to populate this card.",
      footnote: "Source: typing samples saved in this app only.",
      tone: typingEntryCount ? "neutral" : "warning",
    },
  ];

  return {
    days,
    productiveTotal,
    distractingTotal,
    focusTotal,
    avgSleep,
    avgTyping,
    productivityRatio,
    usageEntryCount,
    sleepEntryCount,
    typingEntryCount,
    loggedDayCount,
    summaryCards,
    notes,
    maxDailyMinutes: days.reduce((current, day) => Math.max(current, day.productiveMinutes + day.distractingMinutes, 1), 1),
    rangeLabel: formatDateRange(dates[0], dates[dates.length - 1]),
  };
}
