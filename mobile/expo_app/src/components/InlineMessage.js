import { Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "./AppButton";
import { colors, radii, spacing, typography } from "../theme";

const toneStyles = {
  success: {
    backgroundColor: colors.infoSoft,
    borderColor: colors.sand,
    titleColor: colors.mossDark,
    bodyColor: colors.ink,
  },
  info: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    titleColor: colors.ink,
    bodyColor: colors.ink,
  },
  warning: {
    backgroundColor: colors.warningSoft,
    borderColor: colors.sandDark,
    titleColor: colors.clay,
    bodyColor: colors.ink,
  },
  error: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.claySoft,
    titleColor: colors.clay,
    bodyColor: colors.ink,
  },
};

export default function InlineMessage({ tone = "info", title, message, style, actionLabel, onAction }) {
  const activeTone = toneStyles[tone] ?? toneStyles.info;
  return (
    <View style={[styles.wrap, { backgroundColor: activeTone.backgroundColor, borderColor: activeTone.borderColor }, style]}>
      <View style={styles.textWrap}>
        {title ? <Text style={[styles.title, { color: activeTone.titleColor }]}>{title}</Text> : null}
        <Text style={[styles.message, { color: activeTone.bodyColor }]}>{message}</Text>
      </View>
      {actionLabel && onAction ? <AppButton label={actionLabel} onPress={onAction} variant="text" style={styles.action} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderWidth: 1,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    ...typography.bodyStrong,
    marginBottom: spacing.xxs,
  },
  message: {
    ...typography.body,
  },
  action: {
    alignSelf: "flex-start",
    marginTop: spacing.sm,
  },
});
