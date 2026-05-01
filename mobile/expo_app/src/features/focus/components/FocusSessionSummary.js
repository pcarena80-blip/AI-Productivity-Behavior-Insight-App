import MetricCard from "../../../components/MetricCard";
import MetricCardGrid from "../../../components/MetricCardGrid";

export default function FocusSessionSummary({ completedCount, interruptedCount }) {
  const cards = [
    {
      title: "Completed sessions",
      value: `${completedCount}`,
      detail: completedCount ? `${completedCount} saved completed ${completedCount === 1 ? "session" : "sessions"}.` : "No completed sessions saved yet.",
      footnote: "Source: confirmed in-app focus sessions only.",
      tone: "positive",
    },
    {
      title: "Interrupted sessions",
      value: `${interruptedCount}`,
      detail: interruptedCount ? `${interruptedCount} interrupted ${interruptedCount === 1 ? "session" : "sessions"} saved.` : "No interrupted sessions saved yet.",
      footnote: "Source: sessions you ended early and chose to save.",
      tone: "warning",
    },
  ];

  return (
    <MetricCardGrid minItemWidth={220}>
      {cards.map((card) => (
        <MetricCard key={card.title} {...card} />
      ))}
    </MetricCardGrid>
  );
}
