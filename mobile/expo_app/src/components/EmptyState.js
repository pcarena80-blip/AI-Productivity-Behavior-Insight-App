import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "./AppButton";
import { colors, spacing, typography } from "../theme";

export default function EmptyState({ icon = "sparkles-outline", title, description, actionLabel, onAction }) {
  return (
    <View style={styles.wrap}>
      <Ionicons accessible={false} name={icon} size={24} color={colors.moss} style={styles.icon} />
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction ? <AppButton label={actionLabel} onPress={onAction} variant="secondary" style={styles.button} accessibilityHint="Starts the next recommended action for this empty section" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "flex-start",
    paddingVertical: spacing.sm,
  },
  icon: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.cardTitle,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  button: {
    alignSelf: "flex-start",
  },
});
