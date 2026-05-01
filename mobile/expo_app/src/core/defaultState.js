import { DEFAULT_FOCUS_OPTIONS } from "./constants";

/** @type {import("../types/app").AppSettings} */
export const DEFAULT_SETTINGS = {
  defaultFocusMinutes: DEFAULT_FOCUS_OPTIONS[0],
  activityReminderEnabled: true,
  sleepReminderEnabled: false,
  reminderTime: "20:00",
};

/** @type {import("../types/app").AppState} */
export const DEFAULT_APP_STATE = {
  consented: false,
  settings: DEFAULT_SETTINGS,
  focusDraft: null,
  usageEntries: [],
  sleepEntries: [],
  typingEntries: [],
  focusSessions: [],
};
