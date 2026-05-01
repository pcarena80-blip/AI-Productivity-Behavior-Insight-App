import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radii, spacing, touchTargets, typography } from "../theme";

export default function AppButton({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant] ?? variantStyles.primary,
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
        style,
      ]}
    >
      <Text style={[styles.text, textVariantStyles[variant] ?? textVariantStyles.primary, textStyle]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touchTargets.minimum,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  text: {
    ...typography.button,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.42,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.moss,
    borderColor: colors.moss,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  light: {
    backgroundColor: "rgba(255,255,255,0.10)",
    borderColor: "rgba(255,255,255,0.18)",
  },
  text: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    paddingHorizontal: 0,
  },
  danger: {
    backgroundColor: colors.surface,
    borderColor: colors.clay,
  },
});

const textVariantStyles = StyleSheet.create({
  primary: {
    color: colors.white,
  },
  secondary: {
    color: colors.ink,
  },
  light: {
    color: colors.white,
  },
  text: {
    color: colors.ink,
  },
  danger: {
    color: colors.clay,
  },
});
