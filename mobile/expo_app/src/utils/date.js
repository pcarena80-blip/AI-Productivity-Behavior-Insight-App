export function dayKey(input) {
  const date = new Date(input);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function startOfDay(input = new Date()) {
  const date = new Date(input);
  date.setHours(12, 0, 0, 0);
  return date;
}

export function buildTrailingDays(anchorDate = new Date(), count = 7) {
  const anchor = startOfDay(anchorDate);
  const days = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const date = new Date(anchor);
    date.setDate(anchor.getDate() - offset);
    days.push(date);
  }
  return days;
}

export function formatWeekdayLabel(input) {
  return new Date(input).toLocaleDateString(undefined, { weekday: "short" });
}

export function formatShortDate(input) {
  return new Date(input).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function formatDateRange(start, end) {
  return `${formatShortDate(start)} - ${formatShortDate(end)}`;
}
