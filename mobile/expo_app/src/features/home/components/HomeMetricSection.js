import MetricCard from "../../../components/MetricCard";
import MetricCardGrid from "../../../components/MetricCardGrid";
import SectionHeader from "../../../components/SectionHeader";

export default function HomeMetricSection({ cards }) {
  return (
    <>
      <SectionHeader title="Today at a glance" description="Each card shows its source and range so the numbers stay easy to trust." />
      <MetricCardGrid minItemWidth={210}>
        {cards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </MetricCardGrid>
    </>
  );
}
