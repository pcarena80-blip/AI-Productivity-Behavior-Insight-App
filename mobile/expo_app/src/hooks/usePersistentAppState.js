import { useEffect, useReducer, useState } from "react";
import { appReducer, hydrateState } from "../core/appReducer";
import { DEFAULT_APP_STATE } from "../core/defaultState";
import { loadStoredState, persistStoredState } from "../storage/appStorage";

export function usePersistentAppState() {
  const [state, dispatch] = useReducer(appReducer, DEFAULT_APP_STATE);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [persistError, setPersistError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      const result = await loadStoredState(DEFAULT_APP_STATE);
      if (!mounted) {
        return;
      }
      dispatch(hydrateState(result.state));
      setLoadError(result.loadError);
      setLoaded(true);
    }

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) {
      return undefined;
    }

    let mounted = true;

    async function persist() {
      const result = await persistStoredState(state);
      if (mounted) {
        setPersistError(result.persistError);
      }
    }

    persist();

    return () => {
      mounted = false;
    };
  }, [loaded, state]);

  return {
    state,
    dispatch,
    isLoading: !loaded,
    loadError,
    persistError,
  };
}
