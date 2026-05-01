/**
 * @typedef {'productive' | 'distracting'} UsageTone
 *
 * @typedef {Object} AppSettings
 * @property {number} defaultFocusMinutes
 * @property {boolean} activityReminderEnabled
 * @property {boolean} sleepReminderEnabled
 * @property {string} reminderTime
 *
 * @typedef {Object} UsageEntry
 * @property {string} id
 * @property {string} appName
 * @property {number} minutes
 * @property {string} category
 * @property {UsageTone} tone
 * @property {string} createdAt
 *
 * @typedef {Object} SleepEntry
 * @property {string} id
 * @property {string} sleepStart
 * @property {string} sleepEnd
 * @property {number} hours
 * @property {string} createdAt
 *
 * @typedef {Object} TypingEntry
 * @property {string} id
 * @property {number} words
 * @property {number} seconds
 * @property {number} wpm
 * @property {string} sample
 * @property {string} createdAt
 *
 * @typedef {Object} FocusPendingResult
 * @property {'Completed' | 'Interrupted'} status
 * @property {number} plannedMinutes
 * @property {number} completedMinutes
 *
 * @typedef {Object} FocusDraft
 * @property {string} label
 * @property {number} sessionMinutes
 * @property {number} remainingSeconds
 * @property {boolean} running
 * @property {FocusPendingResult | null} pendingResult
 * @property {string} lastUpdatedAt
 *
 * @typedef {Object} FocusSession
 * @property {string} id
 * @property {string} label
 * @property {number} plannedMinutes
 * @property {number} completedMinutes
 * @property {'Completed' | 'Interrupted'} status
 * @property {string} createdAt
 *
 * @typedef {Object} AppState
 * @property {boolean} consented
 * @property {AppSettings} settings
 * @property {FocusDraft | null} focusDraft
 * @property {UsageEntry[]} usageEntries
 * @property {SleepEntry[]} sleepEntries
 * @property {TypingEntry[]} typingEntries
 * @property {FocusSession[]} focusSessions
 */

export {};
