import { StyleSheet, Text, View } from "react-native";
import EmptyState from "../../../components/EmptyState";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import { colors, spacing, typography } from "../../../theme";

function DailyBalanceRow({ day, maxDailyMinutes }) {
  const totalMinutes = day.productiveMinutes + day.distractingMinutes;
  const emptyDay = totalMinutes === 0;

  return (
    <View
      accessible
      accessibilityLabel={`${day.label}. ${day.productiveMinutes} minutes productive. ${day.distractingMinutes} minutes distracting. ${day.productiveEntryCount + day.distractingEntryCount} manual activity entries. ${day.dateLabel}.`}
      style={styles.dayRow}
    >
      <View style={styles.dayRowHeader}>
        <Text style={styles.dayLabel}>{day.label}</Text>
        <Text style={styles.dayMeta}>{day.dateLabel}</Text>
      </View>
      <Text style={styles.daySummary}>{emptyDay ? "No activity saved" : `${day.productiveMinutes}m productive - ${day.distractingMinutes}m distracting`}</Text>
      <View accessible={false} style={styles.rail}>
        <View style={[styles.railPositive, { flex: day.productiveMinutes }]} />
        <View style={[styles.railWarning, { flex: day.distractingMinutes }]} />
        <View style={{ flex: Math.max(maxDailyMinutes - totalMinutes, 1) }} />
      </View>
      <Text style={styles.dayFootnote}>{`${day.productiveEntryCount + day.distractingEntryCount} manual activity ${day.productiveEntryCount + day.distractingEntryCount === 1 ? "entry" : "entries"}`}</Text>
    </View>
  );
}

export default function WeeklyDailyBalanceSection({ summary, onNavigate }) {
  return (
    <SurfaceCard>
      <SectionHeader title="Daily balance" description="Productive and distracting minutes are shown only from manual activity logs in this range." />
      {!summary.usageEntryCount ? (
        <EmptyState icon="bar-chart-outline" title="No activity logs in this range" description="Save at least one manual activity entry to see daily balance here." actionLabel="Add activity" onAction={() => onNavigate("log")} />
      ) : (
        summary.days.map((day) => <DailyBalanceRow key={day.key} day={day} maxDailyMinutes={summary.maxDailyMinutes} />)
      )}
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  dayRow: {
    marginBottom: spacing.md,
  },
  dayRowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xxs,
  },
  dayLabel: {
    ...typography.cardTitle,
    color: colors.ink,
  },
  dayMeta: {
    ...typography.meta,
    color: colors.subtleText,
  },
  daySummary: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  rail: {
    flexDirection: "row",
    height: 12,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: colors.background,
    marginBottom: spacing.xs,
  },
  railPositive: {
    backgroundColor: colors.mossDark,
  },
  railWarning: {
    backgroundColor: colors.clay,
  },
  dayFootnote: {
    ...typography.meta,
    color: colors.subtleText,
  },
});
