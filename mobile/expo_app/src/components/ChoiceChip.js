import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radii, spacing, touchTargets, typography } from "../theme";

export default function ChoiceChip({ label, active, onPress, inverse = false, accessibilityLabel, accessibilityHint }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? `Select ${label}`}
      onPress={onPress}
      style={[styles.chip, active && (inverse ? styles.activeInverse : styles.active)]}
    >
      <Text style={[styles.text, active && (inverse ? styles.textActiveInverse : styles.textActive)]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: touchTargets.minimum,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm - 1,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    justifyContent: "center",
  },
  active: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  activeInverse: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderColor: "rgba(255,255,255,0.30)",
  },
  text: {
    ...typography.meta,
    fontWeight: "700",
    color: colors.ink,
  },
  textActive: {
    color: colors.white,
  },
  textActiveInverse: {
    color: colors.white,
  },
});
