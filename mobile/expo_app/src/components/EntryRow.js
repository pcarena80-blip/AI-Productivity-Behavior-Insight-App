import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, touchTargets, typography } from "../theme";

export default function EntryRow({ title, meta, note, pillLabel, pillTone = "neutral", actions = [] }) {
  return (
    <View style={styles.row}>
      <View accessible={false} style={styles.dotWrap}>
        <View style={[styles.dot, pillTone === "warning" ? styles.dotWarning : pillTone === "positive" ? styles.dotPositive : styles.dotNeutral]} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
        {note ? <Text style={styles.note}>{note}</Text> : null}
        {actions.length ? (
          <View style={styles.actionsWrap}>
            {actions.map((action) => (
              <Pressable
                key={action.label}
                accessibilityRole="button"
                accessibilityLabel={`${action.label} ${title}`}
                accessibilityHint={action.tone === "danger" ? "Removes this saved entry from the app" : "Opens this saved entry for editing"}
                onPress={action.onPress}
                style={styles.actionButton}
              >
                <Text style={[styles.actionText, action.tone === "danger" ? styles.actionTextDanger : null]}>{action.label}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>
      {pillLabel ? <Text style={styles.pill}>{pillLabel}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: spacing.sm,
  },
  dotWrap: {
    paddingTop: spacing.xs,
    marginRight: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radii.pill,
  },
  dotPositive: {
    backgroundColor: colors.mossDark,
  },
  dotWarning: {
    backgroundColor: colors.clay,
  },
  dotNeutral: {
    backgroundColor: colors.moss,
  },
  content: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  title: {
    ...typography.cardTitle,
    color: colors.ink,
  },
  meta: {
    ...typography.meta,
    color: colors.muted,
    marginTop: spacing.xxs,
  },
  note: {
    ...typography.meta,
    color: colors.subtleText,
    marginTop: spacing.xxs,
  },
  pill: {
    ...typography.meta,
    color: colors.ink,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 2,
    overflow: "hidden",
    textTransform: "capitalize",
  },
  actionsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.xs,
    marginLeft: -spacing.sm,
  },
  actionButton: {
    minHeight: touchTargets.minimum,
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 2,
  },
  actionText: {
    ...typography.meta,
    color: colors.ink,
    fontWeight: "700",
  },
  actionTextDanger: {
    color: colors.clay,
  },
});
