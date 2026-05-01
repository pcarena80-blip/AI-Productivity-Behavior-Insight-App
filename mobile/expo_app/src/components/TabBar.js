import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, touchTargets, typography } from "../theme";

export default function TabBar({ tabs, activeTab, onChange }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityHint={`Open the ${tab.label} screen`}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(tab.key)}
            style={[styles.tab, active && styles.tabActive]}
          >
            <Ionicons name={tab.icon} size={20} color={active ? colors.ink : colors.subtleText} />
            <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  tab: {
    flex: 1,
    minHeight: touchTargets.minimum,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.md,
    marginHorizontal: spacing.xxs,
    paddingVertical: spacing.xs,
  },
  tabActive: {
    backgroundColor: colors.background,
  },
  label: {
    ...typography.meta,
    fontWeight: "700",
    color: colors.subtleText,
    marginTop: spacing.xxs,
  },
  labelActive: {
    color: colors.ink,
  },
});
