import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import InlineMessage from "../components/InlineMessage";
import ConsentScreen from "../features/onboarding/ConsentScreen";
import { useAppActions } from "../hooks/useAppActions";
import { usePersistentAppState } from "../hooks/usePersistentAppState";
import { colors, layout, spacing } from "../theme";
import Workspace from "./Workspace";

function LoadingScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="small" color={colors.moss} />
      </View>
    </SafeAreaView>
  );
}

function AppShell({ notice, children }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.root}>
        {notice ? (
          <View style={styles.noticeWrap}>
            <InlineMessage tone={notice.tone} title={notice.title} message={notice.message} />
          </View>
        ) : null}
        <View style={styles.content}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

export default function AppRoot() {
  const { isLoading, loadError, persistError, state, dispatch } = usePersistentAppState();
  const actions = useAppActions(state, dispatch);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const notice = persistError
    ? {
        tone: "error",
        title: "Changes may not be saved",
        message: "The app is open, but local storage failed during this session. Recent edits may not persist on this device.",
      }
    : loadError
      ? {
          tone: "warning",
          title: "Saved data could not be read",
          message: "The app started with a safe local fallback. If older entries existed on this device, they could not be loaded.",
        }
      : null;

  if (!state.consented) {
    return (
      <AppShell notice={notice}>
        <View style={styles.onboardingWrap}>
          <ConsentScreen onContinue={actions.onboarding.complete} />
        </View>
      </AppShell>
    );
  }

  return (
    <AppShell notice={notice}>
      <Workspace state={state} actions={actions} />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loadingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  noticeWrap: {
    paddingHorizontal: layout.pagePadding,
    paddingTop: spacing.md,
  },
  onboardingWrap: {
    flex: 1,
    padding: layout.pagePadding,
    justifyContent: "center",
  },
});
