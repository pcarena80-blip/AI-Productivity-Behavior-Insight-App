import { useMemo, useState } from "react";
import { View } from "react-native";
import InlineMessage from "../components/InlineMessage";
import TabBar from "../components/TabBar";
import FocusScreen from "../features/focus/FocusScreen";
import HomeScreen from "../features/home/HomeScreen";
import LogScreen from "../features/log/LogScreen";
import SettingsScreen from "../features/settings/SettingsScreen";
import WeeklyScreen from "../features/weekly/WeeklyScreen";
import { APP_TABS } from "./constants";

export default function Workspace({ state, actions }) {
  const [tab, setTab] = useState("home");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logSectionIntent, setLogSectionIntent] = useState("usage");
  const [undoState, setUndoState] = useState(null);

  function navigate(target) {
    if (target === "settings") {
      setSettingsOpen(true);
      return;
    }
    if (target === "log-sleep") {
      setLogSectionIntent("sleep");
      setTab("log");
      return;
    }
    if (target === "log-typing") {
      setLogSectionIntent("typing");
      setTab("log");
      return;
    }
    if (target === "log") {
      setLogSectionIntent("usage");
    }
    setTab(target);
  }

  function restoreDeletedEntry() {
    if (!undoState) {
      return;
    }
    actions.restoreDeletedEntry(undoState);
    setUndoState(null);
  }

  const usageActions = useMemo(
    () => ({
      add: actions.usage.add,
      update: actions.usage.update,
      remove: (id) => {
        const nextUndoState = actions.usage.remove(id);
        if (nextUndoState) {
          setUndoState(nextUndoState);
        }
      },
    }),
    [actions],
  );

  const sleepActions = useMemo(
    () => ({
      add: actions.sleep.add,
      update: actions.sleep.update,
      remove: (id) => {
        const nextUndoState = actions.sleep.remove(id);
        if (nextUndoState) {
          setUndoState(nextUndoState);
        }
      },
    }),
    [actions],
  );

  const typingActions = useMemo(
    () => ({
      add: actions.typing.add,
      remove: (id) => {
        const nextUndoState = actions.typing.remove(id);
        if (nextUndoState) {
          setUndoState(nextUndoState);
        }
      },
    }),
    [actions],
  );

  return (
    <View style={{ flex: 1 }}>
      {undoState ? (
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <InlineMessage tone="warning" title={undoState.title} message={undoState.message} actionLabel="Undo" onAction={restoreDeletedEntry} />
        </View>
      ) : null}

      <View style={{ flex: 1 }}>
        {settingsOpen ? (
          <SettingsScreen
            state={state}
            onClose={() => setSettingsOpen(false)}
            onUpdateSettings={actions.settings.update}
            onClearSavedData={() => {
              setUndoState(null);
              actions.settings.clearSavedData();
            }}
            onResetSettings={actions.settings.reset}
            onRestartOnboarding={() => {
              setSettingsOpen(false);
              setUndoState(null);
              actions.onboarding.restart();
            }}
          />
        ) : null}
        {!settingsOpen && tab === "home" ? <HomeScreen state={state} onNavigate={navigate} onOpenSettings={() => setSettingsOpen(true)} /> : null}
        {!settingsOpen && tab === "log" ? <LogScreen state={state} usageActions={usageActions} sleepActions={sleepActions} typingActions={typingActions} initialSection={logSectionIntent} /> : null}
        {!settingsOpen && tab === "focus" ? <FocusScreen sessions={state.focusSessions} onAddFocus={actions.focus.addSession} focusDraft={state.focusDraft} setFocusDraft={actions.focus.setDraft} defaultFocusMinutes={state.settings.defaultFocusMinutes} /> : null}
        {!settingsOpen && tab === "weekly" ? <WeeklyScreen state={state} onNavigate={navigate} /> : null}
      </View>

      {!settingsOpen ? <TabBar tabs={APP_TABS} activeTab={tab} onChange={setTab} /> : null}
    </View>
  );
}
