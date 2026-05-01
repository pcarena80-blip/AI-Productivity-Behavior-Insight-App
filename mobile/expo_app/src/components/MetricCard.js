import { StyleSheet, Text, View } from "react-native";
import SurfaceCard from "./SurfaceCard";
import { colors, spacing, toneColors, typography } from "../theme";

export default function MetricCard({ title, value, detail, footnote, tone = "neutral", style }) {
  const accessibilityParts = [title, value, detail, footnote].filter(Boolean);

  return (
    <SurfaceCard accessible accessibilityLabel={accessibilityParts.join(". ")} style={[styles.card, style]}>
      <View accessible={false} style={[styles.accent, { backgroundColor: toneColors[tone] ?? toneColors.neutral }]} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      {detail ? <Text style={styles.detail}>{detail}</Text> : null}
      {footnote ? <Text style={styles.footnote}>{footnote}</Text> : null}
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 150,
    marginBottom: 0,
  },
  accent: {
    width: 42,
    height: 5,
    borderRadius: 999,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.meta,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.metricValue,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  detail: {
    ...typography.body,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  footnote: {
    ...typography.meta,
    color: colors.subtleText,
  },
});
