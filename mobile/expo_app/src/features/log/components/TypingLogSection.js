import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../../components/AppButton";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import TextField from "../../../components/TextField";
import { colors, spacing, typography } from "../../../theme";

export default function TypingLogSection({ typingDraft, liveTyping, typingError, onChange, onSave }) {
  return (
    <SurfaceCard>
      <SectionHeader title="Typing sample" description="Save a short in-app writing sample to compare pace over time." />
      <TextField
        label="Sample"
        multiline
        placeholder="Write naturally for 20-30 seconds..."
        value={typingDraft}
        onChangeText={onChange}
        helperText="Only WPM, word count, and seconds are saved in this Expo build. The typed text itself is not stored."
        error={typingError}
      />
      <View style={styles.typingStatsRow}>
        <View style={styles.typingStatCard}>
          <Text style={styles.typingStatLabel}>Live WPM</Text>
          <Text style={styles.typingStatValue}>{liveTyping ? `${liveTyping.wpm}` : "0"}</Text>
        </View>
        <View style={styles.typingStatCard}>
          <Text style={styles.typingStatLabel}>Words</Text>
          <Text style={styles.typingStatValue}>{liveTyping ? `${liveTyping.words}` : "0"}</Text>
        </View>
        <View style={styles.typingStatCard}>
          <Text style={styles.typingStatLabel}>Seconds</Text>
          <Text style={styles.typingStatValue}>{liveTyping ? `${liveTyping.seconds}` : "0"}</Text>
        </View>
      </View>
      <AppButton label="Save typing sample" onPress={onSave} variant="primary" />
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  typingStatsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.md,
    marginHorizontal: -spacing.xxs,
  },
  typingStatCard: {
    width: "50%",
    paddingHorizontal: spacing.xxs,
    marginBottom: spacing.xs,
  },
  typingStatLabel: {
    ...typography.meta,
    color: colors.subtleText,
    marginBottom: spacing.xxs,
  },
  typingStatValue: {
    ...typography.cardTitle,
    color: colors.ink,
    backgroundColor: colors.background,
    borderRadius: 16,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    overflow: "hidden",
  },
});
