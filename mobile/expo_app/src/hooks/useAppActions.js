import { useMemo } from "react";
import {
  addCollectionEntry,
  clearSavedData,
  completeOnboarding,
  deleteCollectionEntry,
  resetSettings,
  restartOnboarding,
  restoreCollectionEntry,
  setFocusDraft,
  updateCollectionEntry,
  updateSettings,
} from "../core/appReducer";

function sameJson(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

export function useAppActions(state, dispatch) {
  return useMemo(() => {
    function removeCollectionItem(key, id, title) {
      const index = state[key]?.findIndex?.((item) => item.id === id) ?? -1;
      if (index === -1) {
        return null;
      }
      const item = state[key][index];
      dispatch(deleteCollectionEntry(key, id));
      return {
        key,
        index,
        item,
        title,
        message: "Undo to restore it.",
      };
    }

    return {
      onboarding: {
        complete() {
          dispatch(completeOnboarding());
        },
        restart() {
          dispatch(restartOnboarding());
        },
      },
      settings: {
        update(partialSettings) {
          dispatch(updateSettings(partialSettings));
        },
        reset() {
          dispatch(resetSettings());
        },
        clearSavedData() {
          dispatch(clearSavedData());
        },
      },
      usage: {
        add(entry) {
          dispatch(addCollectionEntry("usageEntries", entry));
        },
        update(id, updates) {
          dispatch(updateCollectionEntry("usageEntries", id, updates));
        },
        remove(id) {
          return removeCollectionItem("usageEntries", id, "Activity deleted");
        },
      },
      sleep: {
        add(entry) {
          dispatch(addCollectionEntry("sleepEntries", entry));
        },
        update(id, updates) {
          dispatch(updateCollectionEntry("sleepEntries", id, updates));
        },
        remove(id) {
          return removeCollectionItem("sleepEntries", id, "Sleep entry deleted");
        },
      },
      typing: {
        add(entry) {
          dispatch(addCollectionEntry("typingEntries", entry));
        },
        remove(id) {
          return removeCollectionItem("typingEntries", id, "Typing sample deleted");
        },
      },
      focus: {
        addSession(entry) {
          dispatch(addCollectionEntry("focusSessions", entry));
        },
        setDraft(nextDraft) {
          if (sameJson(state.focusDraft, nextDraft)) {
            return;
          }
          dispatch(setFocusDraft(nextDraft));
        },
      },
      restoreDeletedEntry(undoState) {
        if (!undoState) {
          return;
        }
        dispatch(restoreCollectionEntry(undoState.key, undoState.index, undoState.item));
      },
    };
  }, [dispatch, state]);
}
