import { useState } from "react";
import { Text, View } from "react-native";
import AppButton from "../../components/AppButton";
import PageHeader from "../../components/PageHeader";
import SurfaceCard from "../../components/SurfaceCard";
import { colors, radii, spacing, typography } from "../../theme";

const steps = [
  {
    key: "track",
    eyebrow: "Welcome",
    title: "Track what you choose to save.",
    description: "This app stores manual logs, focus sessions, and weekly summaries on this device. It does not pretend to read device-wide behavior in Expo Go.",
    cards: [
      { title: "Activity logs", body: "Save manual entries for productive and distracting time." },
      { title: "Sleep entries", body: "Save bedtime and wake time to calculate hours slept." },
    ],
  },
  {
    key: "understand",
    eyebrow: "How it works",
    title: "Every number should be explainable.",
    description: "Weekly summaries are calculated only from the entries you save. App names do not automatically determine productivity.",
    cards: [
      { title: "Manual means manual", body: "If you mark Instagram as productive, the app shows it as productive because you chose that label." },
      { title: "Typing samples", body: "Typing pace comes only from short in-app samples you save here." },
    ],
  },
  {
    key: "start",
    eyebrow: "Get started",
    title: "Use one screen at a time.",
    description: "Home shows today, Log saves inputs, Focus runs one timer, and Weekly explains the last 7 days. Nothing is hidden behind fake AI.",
    cards: [
      { title: "Your data stays local", body: "Cloud sync and export are not implemented in this Expo Go build yet." },
      { title: "You stay in control", body: "You can edit or delete entries, save interrupted sessions, and review all metrics from their source." },
    ],
  },
];

function CapabilityRow({ title, body }) {
  return (
    <SurfaceCard>
      <Text style={{ ...typography.cardTitle, color: colors.ink, marginBottom: spacing.xxs }}>{title}</Text>
      <Text style={{ ...typography.body, color: colors.muted }}>{body}</Text>
    </SurfaceCard>
  );
}

export default function ConsentScreen({ onContinue }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  return (
    <View>
      <PageHeader eyebrow={step.eyebrow} title={step.title} description={step.description} />
      <View style={{ flexDirection: "row", marginBottom: spacing.lg }}>
        {steps.map((item, index) => (
          <View
            key={item.key}
            style={{
              flex: 1,
              height: 6,
              borderRadius: radii.pill,
              backgroundColor: index <= stepIndex ? colors.moss : colors.border,
              marginRight: index === steps.length - 1 ? 0 : spacing.xs,
            }}
          />
        ))}
      </View>

      {step.cards.map((card) => (
        <CapabilityRow key={card.title} title={card.title} body={card.body} />
      ))}

      <View style={{ flexDirection: "row", marginTop: spacing.sm }}>
        {stepIndex > 0 ? <AppButton label="Back" onPress={() => setStepIndex((current) => current - 1)} variant="secondary" style={{ flex: 1, marginRight: spacing.sm }} /> : null}
        <AppButton label={isLastStep ? "Open the workspace" : "Next"} onPress={isLastStep ? onContinue : () => setStepIndex((current) => current + 1)} variant="primary" style={{ flex: 1 }} />
      </View>
    </View>
  );
}
