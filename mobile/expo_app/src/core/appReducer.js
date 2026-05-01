import { DEFAULT_SETTINGS } from "./defaultState";

const COLLECTION_KEYS = new Set(["usageEntries", "sleepEntries", "typingEntries", "focusSessions"]);

export const AppActionTypes = {
  HYDRATE_STATE: "HYDRATE_STATE",
  COMPLETE_ONBOARDING: "COMPLETE_ONBOARDING",
  RESTART_ONBOARDING: "RESTART_ONBOARDING",
  UPDATE_SETTINGS: "UPDATE_SETTINGS",
  RESET_SETTINGS: "RESET_SETTINGS",
  CLEAR_SAVED_DATA: "CLEAR_SAVED_DATA",
  ADD_COLLECTION_ENTRY: "ADD_COLLECTION_ENTRY",
  UPDATE_COLLECTION_ENTRY: "UPDATE_COLLECTION_ENTRY",
  DELETE_COLLECTION_ENTRY: "DELETE_COLLECTION_ENTRY",
  RESTORE_COLLECTION_ENTRY: "RESTORE_COLLECTION_ENTRY",
  SET_FOCUS_DRAFT: "SET_FOCUS_DRAFT",
};

function canEditCollection(key) {
  return COLLECTION_KEYS.has(key);
}

function updateCollection(state, key, updater) {
  if (!canEditCollection(key)) {
    return state;
  }

  return {
    ...state,
    [key]: updater(state[key] ?? []),
  };
}

export function hydrateState(payload) {
  return { type: AppActionTypes.HYDRATE_STATE, payload };
}

export function completeOnboarding() {
  return { type: AppActionTypes.COMPLETE_ONBOARDING };
}

export function restartOnboarding() {
  return { type: AppActionTypes.RESTART_ONBOARDING };
}

export function updateSettings(payload) {
  return { type: AppActionTypes.UPDATE_SETTINGS, payload };
}

export function resetSettings() {
  return { type: AppActionTypes.RESET_SETTINGS };
}

export function clearSavedData() {
  return { type: AppActionTypes.CLEAR_SAVED_DATA };
}

export function addCollectionEntry(key, entry) {
  return { type: AppActionTypes.ADD_COLLECTION_ENTRY, payload: { key, entry } };
}

export function updateCollectionEntry(key, id, updates) {
  return { type: AppActionTypes.UPDATE_COLLECTION_ENTRY, payload: { key, id, updates } };
}

export function deleteCollectionEntry(key, id) {
  return { type: AppActionTypes.DELETE_COLLECTION_ENTRY, payload: { key, id } };
}

export function restoreCollectionEntry(key, index, entry) {
  return { type: AppActionTypes.RESTORE_COLLECTION_ENTRY, payload: { key, index, entry } };
}

export function setFocusDraft(draft) {
  return { type: AppActionTypes.SET_FOCUS_DRAFT, payload: draft };
}

export function appReducer(state, action) {
  switch (action.type) {
    case AppActionTypes.HYDRATE_STATE:
      return action.payload ?? state;
    case AppActionTypes.COMPLETE_ONBOARDING:
      return { ...state, consented: true };
    case AppActionTypes.RESTART_ONBOARDING:
      return { ...state, consented: false };
    case AppActionTypes.UPDATE_SETTINGS:
      return {
        ...state,
        settings: {
          ...state.settings,
          ...(action.payload ?? {}),
        },
      };
    case AppActionTypes.RESET_SETTINGS:
      return {
        ...state,
        settings: DEFAULT_SETTINGS,
      };
    case AppActionTypes.CLEAR_SAVED_DATA:
      return {
        ...state,
        usageEntries: [],
        sleepEntries: [],
        typingEntries: [],
        focusSessions: [],
        focusDraft: null,
      };
    case AppActionTypes.ADD_COLLECTION_ENTRY:
      return updateCollection(state, action.payload.key, (entries) => [action.payload.entry, ...entries]);
    case AppActionTypes.UPDATE_COLLECTION_ENTRY:
      return updateCollection(state, action.payload.key, (entries) =>
        entries.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload.updates } : item)),
      );
    case AppActionTypes.DELETE_COLLECTION_ENTRY:
      return updateCollection(state, action.payload.key, (entries) =>
        entries.filter((item) => item.id !== action.payload.id),
      );
    case AppActionTypes.RESTORE_COLLECTION_ENTRY:
      return updateCollection(state, action.payload.key, (entries) => {
        const nextEntries = [...entries];
        nextEntries.splice(Math.min(action.payload.index, nextEntries.length), 0, action.payload.entry);
        return nextEntries;
      });
    case AppActionTypes.SET_FOCUS_DRAFT:
      return {
        ...state,
        focusDraft: action.payload ?? null,
      };
    default:
      return state;
  }
}
