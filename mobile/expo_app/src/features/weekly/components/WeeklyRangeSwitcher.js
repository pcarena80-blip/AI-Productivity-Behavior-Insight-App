import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import AppButton from "../../../components/AppButton";
import SurfaceCard from "../../../components/SurfaceCard";
import { colors, spacing, typography } from "../../../theme";

export default function WeeklyRangeSwitcher({ rangeLabel, loggedDayCount, weekOffset, onPrevious, onNext }) {
  const { width } = useWindowDimensions();
  const compact = width < 420;

  return (
    <SurfaceCard>
      <View style={[styles.switcherRow, compact && styles.switcherRowCompact]}>
        <AppButton label="Previous" onPress={onPrevious} variant="secondary" accessibilityHint="Show the previous 7-day range" style={compact ? styles.switcherButtonCompact : null} />
        <View style={styles.switcherCenter}>
          <Text accessibilityRole="header" style={styles.switcherLabel}>{rangeLabel}</Text>
          <Text style={styles.switcherMeta}>{`${loggedDayCount} of 7 days with saved data`}</Text>
        </View>
        <AppButton label="Next" onPress={onNext} variant="secondary" disabled={weekOffset === 0} accessibilityHint="Move forward to a newer 7-day range" style={compact ? styles.switcherButtonCompact : null} />
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  switcherRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switcherRowCompact: {
    flexWrap: "wrap",
  },
  switcherButtonCompact: {
    minWidth: 120,
    marginBottom: spacing.sm,
  },
  switcherCenter: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  switcherLabel: {
    ...typography.cardTitle,
    color: colors.ink,
    textAlign: "center",
  },
  switcherMeta: {
    ...typography.meta,
    color: colors.subtleText,
    textAlign: "center",
    marginTop: spacing.xxs,
  },
});
