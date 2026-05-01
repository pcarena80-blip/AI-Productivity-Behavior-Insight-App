import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, touchTargets, typography } from "../theme";

export default function SegmentedControl({ segments, value, onChange }) {
  return (
    <View accessible={false} style={styles.wrap}>
      {segments.map((segment) => {
        const active = segment.key === value;
        return (
          <Pressable
            key={segment.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={segment.label}
            accessibilityHint={`Open the ${segment.label} section`}
            onPress={() => onChange(segment.key)}
            style={[styles.segment, active && styles.segmentActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{segment.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.pill,
    padding: spacing.xxs,
    marginBottom: spacing.lg,
  },
  segment: {
    flex: 1,
    minHeight: touchTargets.minimum,
    borderRadius: radii.pill,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  segmentActive: {
    backgroundColor: colors.surface,
  },
  label: {
    ...typography.meta,
    fontWeight: "700",
    color: colors.subtleText,
  },
  labelActive: {
    color: colors.ink,
  },
});
