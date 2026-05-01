import { StyleSheet, Text, TextInput, View } from "react-native";
import { borders, colors, radii, spacing, typography } from "../theme";

export default function TextField({
  label,
  value,
  onChangeText,
  helperText,
  error,
  multiline = false,
  style,
  inputStyle,
  labelStyle,
  helperStyle,
  errorStyle,
  accessibilityHint,
  ...rest
}) {
  return (
    <View style={style}>
      {label ? <Text style={[styles.label, labelStyle]}>{label}</Text> : null}
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint ?? helperText}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={colors.subtleText}
        multiline={multiline}
        style={[styles.input, multiline && styles.multiline, error ? styles.inputError : null, inputStyle]}
        {...rest}
      />
      {error ? <Text style={[styles.error, errorStyle]}>{error}</Text> : helperText ? <Text style={[styles.helper, helperStyle]}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.bodyStrong,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.input,
    backgroundColor: colors.background,
    color: colors.ink,
    borderRadius: radii.md,
    borderWidth: borders.width,
    borderColor: borders.color,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    marginBottom: spacing.xs,
  },
  multiline: {
    minHeight: 132,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: colors.clay,
  },
  helper: {
    ...typography.meta,
    color: colors.subtleText,
    marginBottom: spacing.sm,
  },
  error: {
    ...typography.meta,
    color: colors.clay,
    marginBottom: spacing.sm,
  },
});
