import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { colors, spacing, typography } from "../theme";

export default function PageHeader({ eyebrow, title, description, action }) {
  const { width } = useWindowDimensions();
  const compact = width < 420;

  return (
    <View style={styles.wrap}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <View style={[styles.row, compact && styles.rowCompact]}>
        <View style={styles.copyWrap}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
        {action ? <View style={[styles.actionWrap, compact && styles.actionWrapCompact]}>{action}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  rowCompact: {
    flexDirection: "column",
  },
  copyWrap: {
    flex: 1,
    paddingRight: spacing.md,
  },
  actionWrap: {
    marginLeft: spacing.md,
  },
  actionWrapCompact: {
    marginLeft: 0,
    marginTop: spacing.sm,
    alignSelf: "flex-start",
  },
  eyebrow: {
    ...typography.eyebrow,
    color: colors.subtleText,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.pageTitle,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.muted,
  },
});
