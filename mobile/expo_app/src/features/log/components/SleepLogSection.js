import { StyleSheet, View } from "react-native";
import AppButton from "../../../components/AppButton";
import InlineMessage from "../../../components/InlineMessage";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import TextField from "../../../components/TextField";
import { spacing } from "../../../theme";
import { computeSleepHours } from "../../../utils/metrics";

export default function SleepLogSection({ draft, errors, editingId, onChangeDraft, onSave, onCancel }) {
  const previewHours = computeSleepHours(draft.sleepStart, draft.sleepEnd);

  return (
    <SurfaceCard>
      <SectionHeader title="Sleep entry" description="Save bedtime and wake time. The app calculates hours from your manual entry." />
      <TextField label="Bedtime" placeholder="23:30" value={draft.sleepStart} onChangeText={(value) => onChangeDraft({ sleepStart: value })} helperText="Use 24-hour time." error={errors.sleepStart} />
      <TextField label="Wake time" placeholder="07:30" value={draft.sleepEnd} onChangeText={(value) => onChangeDraft({ sleepEnd: value })} helperText="If wake time is earlier than bedtime, the app treats it as the next day." error={errors.sleepEnd} />
      <InlineMessage tone="info" title="Calculated duration" message={previewHours ? `${previewHours} hours from this manual entry.` : "Add valid 24-hour times to preview the duration."} />
      <View style={styles.actionRow}>
        <AppButton label={editingId ? "Save changes" : "Save sleep entry"} onPress={onSave} variant="primary" style={styles.actionButton} />
        {editingId ? <AppButton label="Cancel" onPress={onCancel} variant="secondary" style={styles.actionButton} /> : null}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
    minWidth: 150,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
});
