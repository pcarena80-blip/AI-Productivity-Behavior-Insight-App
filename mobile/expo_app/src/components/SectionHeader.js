import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme";

export default function SectionHeader({ title, description, action, style }) {
  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.copyWrap}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      {action ? <View style={styles.actionWrap}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.md,
  },
  copyWrap: {
    flex: 1,
  },
  actionWrap: {
    marginTop: spacing.xs,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.muted,
  },
});
