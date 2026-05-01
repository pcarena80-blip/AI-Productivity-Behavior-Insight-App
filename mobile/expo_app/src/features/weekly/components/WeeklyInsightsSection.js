import InlineMessage from "../../../components/InlineMessage";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";

export default function WeeklyInsightsSection({ notes }) {
  return (
    <SurfaceCard>
      <SectionHeader title="Interpretation" description="Plain-language notes from the saved data in this range." />
      {notes.map((note) => (
        <InlineMessage key={note} tone="info" message={note} />
      ))}
    </SurfaceCard>
  );
}
