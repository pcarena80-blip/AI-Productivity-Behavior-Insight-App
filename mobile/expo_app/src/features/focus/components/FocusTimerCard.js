import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../../components/AppButton";
import ChoiceChip from "../../../components/ChoiceChip";
import InlineMessage from "../../../components/InlineMessage";
import SurfaceCard from "../../../components/SurfaceCard";
import TextField from "../../../components/TextField";
import { FOCUS_PRESETS } from "../../../core/constants";
import { colors, spacing, typography } from "../../../theme";
import { formatFocusClock } from "../../../utils/focus";

function FocusStateTitle({ currentState }) {
  if (currentState === "running") {
    return "In progress";
  }
  if (currentState === "paused") {
    return "Paused";
  }
  if (currentState === "completed") {
    return "Completed";
  }
  if (currentState === "review") {
    return "Review and save";
  }
  return "Ready to start";
}

export default function FocusTimerCard({ currentState, label, sessionMinutes, customMinutes, customError, remainingSeconds, pendingResult, onChangeLabel, onChangeCustomMinutes, onApplyPreset, onApplyCustomDuration, onStart, onPause, onResume, onReset, onEndSession, onSavePendingResult, onDiscardPendingResult }) {
  return (
    <SurfaceCard tone="dark" style={styles.heroCard}>
      <Text style={styles.heroEyebrow}><FocusStateTitle currentState={currentState} /></Text>
      <Text style={styles.clock}>{formatFocusClock(remainingSeconds)}</Text>
      <Text style={styles.heroBody}>Source: the in-app focus timer only. Sessions are saved on this device after you confirm them.</Text>

      <TextField
        label="Session name"
        value={label}
        onChangeText={onChangeLabel}
        helperText="Used when you save the session."
        style={styles.darkFieldWrap}
        inputStyle={styles.darkInput}
        labelStyle={styles.darkFieldLabel}
        helperStyle={styles.darkFieldHelper}
        accessibilityHint="Enter a short label for this focus session"
      />

      <Text style={styles.durationTitle}>Duration</Text>
      <Text style={styles.durationBody}>{`Current session length: ${sessionMinutes} minutes.`}</Text>
      <View style={styles.choiceRow}>
        {FOCUS_PRESETS.map((option) => (
          <ChoiceChip key={option} label={`${option} min`} active={sessionMinutes === option} onPress={() => onApplyPreset(option)} inverse accessibilityLabel={`Focus preset ${option} minutes`} accessibilityHint={`Switch the timer to ${option} minutes`} />
        ))}
      </View>

      <View style={styles.customRow}>
        <TextField
          label="Custom minutes"
          value={customMinutes}
          onChangeText={onChangeCustomMinutes}
          keyboardType="number-pad"
          placeholder="75"
          helperText="Optional. Use this only when the timer is not running."
          error={customError}
          style={styles.customField}
          inputStyle={styles.customInput}
          labelStyle={styles.darkFieldLabel}
          helperStyle={styles.darkFieldHelper}
          errorStyle={styles.darkFieldError}
          accessibilityHint="Enter a custom focus duration between 5 and 180 minutes"
        />
        <AppButton label="Apply" onPress={onApplyCustomDuration} variant="light" style={styles.customButton} accessibilityHint="Apply the custom focus duration" />
      </View>

      <View style={styles.actionCluster}>
        {currentState === "ready" ? <AppButton label="Start" onPress={onStart} variant="primary" style={styles.fullButton} accessibilityHint="Start the focus timer" /> : null}
        {currentState === "running" ? (
          <>
            <AppButton label="Pause" onPress={onPause} variant="light" style={styles.actionButton} accessibilityHint="Pause the running focus timer" />
            <AppButton label="End session" onPress={onEndSession} variant="secondary" style={styles.actionButton} accessibilityHint="Stop the timer and review the interrupted session" />
          </>
        ) : null}
        {currentState === "paused" ? (
          <>
            <AppButton label="Resume" onPress={onResume} variant="primary" style={styles.actionButton} accessibilityHint="Resume the paused focus timer" />
            <AppButton label="Reset" onPress={onReset} variant="secondary" style={styles.actionButton} accessibilityHint="Reset the timer back to the full duration" />
            <AppButton label="Save interrupted" onPress={onEndSession} variant="light" style={styles.fullButton} accessibilityHint="Move this paused timer to review and save it as interrupted" />
          </>
        ) : null}
        {pendingResult ? (
          <>
            <InlineMessage tone={pendingResult.status === "Completed" ? "success" : "warning"} title={pendingResult.status === "Completed" ? "Ready to save" : "Interrupted session"} message={`Planned ${pendingResult.plannedMinutes}m - Reached ${pendingResult.completedMinutes}m.`} style={styles.resultNotice} />
            <AppButton label="Save session" onPress={onSavePendingResult} variant="primary" style={styles.actionButton} accessibilityHint="Save this focus session to local history" />
            <AppButton label="Discard" onPress={onDiscardPendingResult} variant="secondary" style={styles.actionButton} accessibilityHint="Discard the current pending focus session" />
          </>
        ) : null}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginBottom: spacing.lg,
  },
  heroEyebrow: {
    ...typography.eyebrow,
    color: "#BFD6C8",
    marginBottom: spacing.sm,
  },
  clock: {
    ...typography.heroValue,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  heroBody: {
    ...typography.body,
    color: "rgba(255,255,255,0.78)",
    marginBottom: spacing.md,
  },
  darkFieldWrap: {
    marginBottom: spacing.md,
  },
  darkFieldLabel: {
    ...typography.bodyStrong,
    color: colors.white,
  },
  darkFieldHelper: {
    ...typography.meta,
    color: "rgba(255,255,255,0.76)",
  },
  darkFieldError: {
    ...typography.meta,
    color: "#FFD0C2",
  },
  darkInput: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.18)",
    color: colors.white,
  },
  durationTitle: {
    ...typography.bodyStrong,
    color: colors.white,
    marginBottom: spacing.xxs,
  },
  durationBody: {
    ...typography.meta,
    color: "rgba(255,255,255,0.76)",
    marginBottom: spacing.sm,
  },
  choiceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.sm,
  },
  customRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-end",
    marginBottom: spacing.lg,
  },
  customField: {
    flex: 1,
    minWidth: 180,
    marginBottom: 0,
    marginRight: spacing.sm,
  },
  customInput: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.18)",
    color: colors.white,
  },
  customButton: {
    minWidth: 92,
    marginBottom: spacing.sm,
  },
  actionCluster: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xxs,
  },
  actionButton: {
    flex: 1,
    minWidth: 140,
    marginHorizontal: spacing.xxs,
    marginBottom: spacing.sm,
  },
  fullButton: {
    width: "100%",
    marginHorizontal: spacing.xxs,
    marginBottom: spacing.sm,
  },
  resultNotice: {
    width: "100%",
    marginHorizontal: spacing.xxs,
  },
});
