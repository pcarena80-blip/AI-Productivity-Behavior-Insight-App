import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";

import { DEFAULT_FOCUS_OPTIONS } from "../../core/constants";
import AppButton from "../../components/AppButton";
import ChoiceChip from "../../components/ChoiceChip";
import InlineMessage from "../../components/InlineMessage";
import PageHeader from "../../components/PageHeader";
import SurfaceCard from "../../components/SurfaceCard";
import TextField from "../../components/TextField";
import { colors, layout, spacing, typography } from "../../theme";

function SwitchRow({ title, description, value, onValueChange }) {
  return (
    <View style={styles.switchRow}>
      <View style={styles.switchCopy}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowDescription}>{description}</Text>
      </View>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ true: colors.moss }} />
    </View>
  );
}

export default function SettingsScreen({ state, onClose, onUpdateSettings, onClearSavedData, onResetSettings, onRestartOnboarding }) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const { settings } = state;

  function updateSetting(key, value) {
    onUpdateSettings({ [key]: value });
    setFeedback({ tone: "success", title: "Settings updated", message: "Your preference was saved on this device." });
  }

  function handleClearData() {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    onClearSavedData();
    setConfirmClear(false);
    setFeedback({ tone: "success", title: "Saved entries cleared", message: "Usage, sleep, typing, focus history, and the saved focus draft were removed from this device." });
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <PageHeader eyebrow="Settings" title="Preferences" description="These preferences are saved on this device and control local behavior only." action={<AppButton label="Back" onPress={onClose} variant="text" />} />
      {feedback ? <InlineMessage tone={feedback.tone} title={feedback.title} message={feedback.message} /> : null}

      <SurfaceCard>
        <Text style={styles.sectionTitle}>Focus defaults</Text>
        <Text style={styles.sectionDescription}>Choose the timer length that should be ready by default when there is no saved focus session.</Text>
        <View style={styles.choiceRow}>
          {DEFAULT_FOCUS_OPTIONS.map((option) => (
            <ChoiceChip key={option} label={`${option} min`} active={settings.defaultFocusMinutes === option} onPress={() => updateSetting("defaultFocusMinutes", option)} accessibilityLabel={`Default focus duration ${option} minutes`} />
          ))}
        </View>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.sectionTitle}>In-app reminders</Text>
        <Text style={styles.sectionDescription}>These reminders appear when you open the app after the chosen time. Background notification delivery is not active in this Expo Go build.</Text>
        <SwitchRow title="Activity reminder" description="Prompt you to save at least one activity entry after the reminder time." value={settings.activityReminderEnabled} onValueChange={(value) => updateSetting("activityReminderEnabled", value)} />
        <SwitchRow title="Sleep reminder" description="Prompt you to save sleep after the reminder time when no recent sleep entry is present." value={settings.sleepReminderEnabled} onValueChange={(value) => updateSetting("sleepReminderEnabled", value)} />
        <TextField label="Reminder time" value={settings.reminderTime} onChangeText={(value) => updateSetting("reminderTime", value)} helperText="Use 24-hour time like 20:00. Reminders are shown only while using the app." />
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.sectionTitle}>Saved data</Text>
        <Text style={styles.sectionDescription}>Everything below is stored locally on this device only.</Text>
        <Text style={styles.dataLine}>{`Activity entries: ${state.usageEntries.length}`}</Text>
        <Text style={styles.dataLine}>{`Sleep entries: ${state.sleepEntries.length}`}</Text>
        <Text style={styles.dataLine}>{`Typing samples: ${state.typingEntries.length}`}</Text>
        <Text style={styles.dataLine}>{`Focus sessions: ${state.focusSessions.length}`}</Text>
        <Text style={styles.dataLine}>{`Saved focus draft: ${state.focusDraft ? "Yes" : "No"}`}</Text>
        <View style={styles.sectionActions}>
          <AppButton label={confirmClear ? "Confirm clear saved data" : "Clear saved data"} onPress={handleClearData} variant="danger" style={styles.sectionActionButton} />
          <AppButton label="Reset settings" onPress={() => { onResetSettings(); setFeedback({ tone: "success", title: "Settings reset", message: "Default settings were restored." }); }} variant="secondary" style={styles.sectionActionButton} />
        </View>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.sectionTitle}>Privacy and onboarding</Text>
        <Text style={styles.sectionDescription}>This build shows only the data you save. It does not infer device-wide activity in Expo Go.</Text>
        <Text style={styles.privacyNote}>Cloud sync and export are still not implemented in this Expo Go build, so your data remains local to this device.</Text>
        <AppButton label="Show onboarding again" onPress={onRestartOnboarding} variant="secondary" />
      </SurfaceCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: layout.pagePadding,
    paddingBottom: 120,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  sectionDescription: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  switchCopy: {
    flex: 1,
    paddingRight: spacing.md,
  },
  rowTitle: {
    ...typography.bodyStrong,
    color: colors.ink,
    marginBottom: spacing.xxs,
  },
  rowDescription: {
    ...typography.body,
    color: colors.muted,
  },
  choiceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dataLine: {
    ...typography.body,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  sectionActions: {
    marginTop: spacing.sm,
  },
  sectionActionButton: {
    marginBottom: spacing.sm,
  },
  privacyNote: {
    ...typography.meta,
    color: colors.subtleText,
    marginBottom: spacing.md,
  },
});
