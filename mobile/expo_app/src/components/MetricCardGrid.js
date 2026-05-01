import { StyleSheet, View, useWindowDimensions } from "react-native";
import { spacing } from "../theme";

export default function MetricCardGrid({ children, minItemWidth = 220, maxColumns = 2, style }) {
  const { width } = useWindowDimensions();
  const availableWidth = Math.max(width - spacing.lg * 2, minItemWidth);
  const columns = Math.max(1, Math.min(maxColumns, Math.floor((availableWidth + spacing.sm) / (minItemWidth + spacing.sm))));
  const childArray = Array.isArray(children) ? children : [children];

  return (
    <View style={[styles.grid, style]}>
      {childArray.map((child, index) => (
        <View key={child?.key ?? index} style={[styles.itemWrap, columns === 1 ? styles.singleColumn : styles.multiColumn]}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xs,
  },
  itemWrap: {
    paddingHorizontal: spacing.xs,
    marginBottom: spacing.xs,
  },
  singleColumn: {
    width: "100%",
  },
  multiColumn: {
    width: "50%",
  },
});
