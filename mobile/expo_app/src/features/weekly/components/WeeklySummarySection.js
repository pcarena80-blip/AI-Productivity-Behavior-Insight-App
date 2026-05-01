import MetricCard from "../../../components/MetricCard";
import MetricCardGrid from "../../../components/MetricCardGrid";
import SectionHeader from "../../../components/SectionHeader";

export default function WeeklySummarySection({ cards }) {
  return (
    <>
      <SectionHeader title="Week summary" description="Each card explains exactly what data it is based on." />
      <MetricCardGrid minItemWidth={220}>
        {cards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </MetricCardGrid>
    </>
  );
}
