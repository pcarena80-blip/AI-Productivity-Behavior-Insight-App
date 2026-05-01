import { StyleSheet, View } from "react-native";
import { borders, colors, radii, shadows, spacing } from "../theme";

export default function SurfaceCard({ children, tone = "default", style, ...rest }) {
  return (
    <View {...rest} style={[styles.base, tone === "dark" ? styles.dark : styles.default, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  default: {
    backgroundColor: colors.surface,
    borderWidth: borders.width,
    borderColor: borders.color,
    ...shadows.card,
  },
  dark: {
    backgroundColor: colors.dark,
    ...shadows.emphasis,
  },
});
