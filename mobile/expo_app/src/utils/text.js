export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}

export function formatCountLabel(count, singular, plural) {
  return `${count} ${pluralize(count, singular, plural)}`;
}

export function formatMinutes(minutes) {
  return `${minutes}m`;
}
