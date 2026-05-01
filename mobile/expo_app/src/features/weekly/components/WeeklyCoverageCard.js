import { StyleSheet, Text } from "react-native";
import SurfaceCard from "../../../components/SurfaceCard";
import { colors, spacing, typography } from "../../../theme";

export default function WeeklyCoverageCard({ summary }) {
  const isEmpty = summary.loggedDayCount === 0;
  const isPartial = summary.loggedDayCount > 0 && summary.loggedDayCount < 7;

  return (
    <SurfaceCard>
      <Text style={styles.eyebrow}>{isEmpty ? "No saved days" : isPartial ? "Partial week" : "Full week"}</Text>
      <Text accessibilityRole="header" style={styles.title}>{`Coverage: ${summary.loggedDayCount} of 7 days`}</Text>
      <Text style={styles.body}>
        {isEmpty
          ? `Nothing was saved in ${summary.rangeLabel}. Add one entry to populate this weekly view.`
          : isPartial
            ? `Range: ${summary.rangeLabel}. Missing days simply mean nothing was saved for those dates.`
            : `Range: ${summary.rangeLabel}. Every day in this view has at least one saved entry.`}
      </Text>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...typography.eyebrow,
    color: colors.subtleText,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  body: {
    ...typography.body,
    color: colors.muted,
  },
});
