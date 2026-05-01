import EmptyState from "../../../components/EmptyState";
import EntryRow from "../../../components/EntryRow";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import { formatShortDate } from "../../../utils/date";

export default function HomeRecentActivitySection({ entries, onAddActivity }) {
  return (
    <SurfaceCard>
      <SectionHeader title="Recent manual activity" description="Recent entries saved on this device. The app name never sets productivity on its own." />
      {entries.length ? (
        entries.map((entry) => (
          <EntryRow
            key={entry.id}
            title={entry.appName}
            meta={`${entry.minutes} min - ${entry.category}`}
            note={`Manual entry - Saved ${formatShortDate(entry.createdAt)} - Marked ${entry.tone} by you`}
            pillLabel={entry.tone}
            pillTone={entry.tone === "productive" ? "positive" : "warning"}
          />
        ))
      ) : (
        <EmptyState
          icon="time-outline"
          title="No activity logged today"
          description="Add your first manual activity entry to start today's timeline."
          actionLabel="Add activity"
          onAction={onAddActivity}
        />
      )}
    </SurfaceCard>
  );
}
