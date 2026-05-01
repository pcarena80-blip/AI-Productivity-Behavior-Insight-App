import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../../components/AppButton";
import SurfaceCard from "../../../components/SurfaceCard";
import { colors, radii, spacing, typography } from "../../../theme";

export default function HomeHero({ snapshot, hasSavedFocusDraft, onStartFocus, onAddActivity, onOpenWeekly }) {
  const hasUsage = snapshot.totalUsageEntryCountToday > 0;
  const heroValue = hasUsage ? `${snapshot.productiveMinutes}m` : "No entries yet";
  const heroBody = hasUsage
    ? `Today - ${snapshot.productiveEntryCount} productive manual ${snapshot.productiveEntryCount === 1 ? "entry" : "entries"}.`
    : "Add one activity or start a focus session to begin today's summary.";

  return (
    <SurfaceCard tone="dark" style={styles.heroCard}>
      <Text style={styles.heroEyebrow}>Today</Text>
      <Text style={styles.heroValue}>{heroValue}</Text>
      <Text style={styles.heroTitle}>Productive time today</Text>
      <Text style={styles.heroBody}>{heroBody}</Text>

      <View style={styles.heroStatsRow}>
        <View style={styles.heroStatHalf}>
          <Text style={styles.heroStatValue}>{snapshot.totalUsageEntryCountToday}</Text>
          <Text style={styles.heroStatLabel}>manual entries</Text>
        </View>
        <View style={styles.heroStatHalf}>
          <Text style={styles.heroStatValue}>{snapshot.focusCompletedCount}</Text>
          <Text style={styles.heroStatLabel}>focus completed</Text>
        </View>
        <View style={styles.heroStatFull}>
          <Text style={styles.heroStatValue}>{snapshot.distractingMinutes}m</Text>
          <Text style={styles.heroStatLabel}>distracting time</Text>
        </View>
      </View>

      <View style={styles.heroActionRow}>
        <AppButton
          label={hasSavedFocusDraft ? "Resume saved focus" : "Start a focus session"}
          onPress={onStartFocus}
          variant="primary"
          style={styles.heroPrimaryButton}
          accessibilityHint="Opens the focus timer screen"
        />
        <AppButton
          label="Add activity"
          onPress={onAddActivity}
          variant="light"
          style={styles.heroSecondaryButton}
          accessibilityHint="Opens the activity log screen"
        />
      </View>
      <AppButton label="See weekly summary" onPress={onOpenWeekly} variant="text" textStyle={styles.heroTextButton} style={styles.heroTextButtonWrap} accessibilityHint="Opens the weekly summary screen" />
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
  heroValue: {
    ...typography.heroValue,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  heroTitle: {
    ...typography.sectionTitle,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  heroBody: {
    ...typography.body,
    color: "rgba(255,255,255,0.80)",
    marginBottom: spacing.lg,
  },
  heroStatsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xxs,
    marginBottom: spacing.lg,
  },
  heroStatHalf: {
    width: "50%",
    paddingHorizontal: spacing.xxs,
    marginBottom: spacing.xs,
  },
  heroStatFull: {
    width: "100%",
    paddingHorizontal: spacing.xxs,
  },
  heroStatValue: {
    ...typography.sectionTitle,
    color: colors.white,
    marginBottom: spacing.xxs,
  },
  heroStatLabel: {
    ...typography.meta,
    color: "rgba(255,255,255,0.72)",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: radii.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    overflow: "hidden",
  },
  heroActionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.sm,
  },
  heroPrimaryButton: {
    flex: 1,
    minWidth: 150,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  heroSecondaryButton: {
    flex: 1,
    minWidth: 140,
    marginBottom: spacing.sm,
  },
  heroTextButtonWrap: {
    alignSelf: "flex-start",
  },
  heroTextButton: {
    color: colors.white,
  },
});
