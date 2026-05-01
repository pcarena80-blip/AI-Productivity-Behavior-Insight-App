import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY } from "../core/constants";

export async function loadStoredState(defaultState) {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: defaultState, loadError: false };
    }

    const parsed = JSON.parse(raw);
    return {
      state: {
        ...defaultState,
        ...parsed,
        settings: {
          ...defaultState.settings,
          ...(parsed.settings ?? {}),
        },
        focusDraft: parsed.focusDraft ?? defaultState.focusDraft,
      },
      loadError: false,
    };
  } catch {
    return { state: defaultState, loadError: true };
  }
}

export async function persistStoredState(state) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { persistError: false };
  } catch {
    return { persistError: true };
  }
}
