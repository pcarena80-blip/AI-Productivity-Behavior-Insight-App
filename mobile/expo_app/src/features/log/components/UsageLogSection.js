import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../../components/AppButton";
import ChoiceChip from "../../../components/ChoiceChip";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import TextField from "../../../components/TextField";
import { CATEGORY_OPTIONS } from "../../../core/constants";
import { colors, spacing, typography } from "../../../theme";

export default function UsageLogSection({ draft, errors, editingId, onChangeDraft, onSave, onCancel }) {
  return (
    <SurfaceCard>
      <SectionHeader title="Activity log" description="Add the app name, minutes, and how that time felt to you." />
      <TextField label="App name" placeholder="Instagram, Gmail, Figma" value={draft.appName} onChangeText={(value) => onChangeDraft({ appName: value })} helperText="Saved exactly as you enter it. The app name does not set productivity automatically." error={errors.appName} />
      <TextField label="Minutes" placeholder="50" keyboardType="number-pad" value={draft.minutes} onChangeText={(value) => onChangeDraft({ minutes: value })} helperText="Use the number of minutes you want reflected in today's summary." error={errors.minutes} />

      <Text style={styles.fieldLabel}>Category</Text>
      <Text style={styles.fieldHelper}>Category only groups activity inside weekly summaries.</Text>
      <View style={styles.choiceRow}>
        {CATEGORY_OPTIONS.map((option) => (
          <ChoiceChip
            key={option}
            label={option}
            active={draft.category === option}
            onPress={() => onChangeDraft({ category: option })}
            accessibilityLabel={`Category ${option}`}
          />
        ))}
      </View>

      <Text style={styles.fieldLabel}>Was this time productive?</Text>
      <View style={styles.choiceRow}>
        <ChoiceChip label="Yes" active={draft.tone === "productive"} onPress={() => onChangeDraft({ tone: "productive" })} accessibilityLabel="Mark this time as productive" />
        <ChoiceChip label="No" active={draft.tone === "distracting"} onPress={() => onChangeDraft({ tone: "distracting" })} accessibilityLabel="Mark this time as distracting" />
      </View>

      <View style={styles.actionRow}>
        <AppButton label={editingId ? "Save changes" : "Save activity"} onPress={onSave} variant="primary" style={styles.actionButton} />
        {editingId ? <AppButton label="Cancel" onPress={onCancel} variant="secondary" style={styles.actionButton} /> : null}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  fieldLabel: {
    ...typography.bodyStrong,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  fieldHelper: {
    ...typography.meta,
    color: colors.subtleText,
    marginBottom: spacing.xs,
  },
  choiceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.sm,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
    minWidth: 140,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
});
