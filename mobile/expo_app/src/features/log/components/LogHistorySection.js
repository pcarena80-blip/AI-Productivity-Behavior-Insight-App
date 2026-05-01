import EmptyState from "../../../components/EmptyState";
import EntryRow from "../../../components/EntryRow";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import { formatShortDate } from "../../../utils/date";

export default function LogHistorySection({ section, usageEntries, sleepEntries, typingEntries, onEditUsage, onDeleteUsage, onEditSleep, onDeleteSleep, onDeleteTyping }) {
  const usageDescription = "Edit or delete manual activity entries.";
  const sleepDescription = "Edit or delete saved sleep entries.";
  const typingDescription = "Typing samples can be deleted, but not edited, because their timing would no longer be trustworthy.";

  return (
    <SurfaceCard>
      <SectionHeader
        title={section === "usage" ? "Saved activity" : section === "sleep" ? "Saved sleep entries" : "Saved typing samples"}
        description={section === "usage" ? usageDescription : section === "sleep" ? sleepDescription : typingDescription}
      />

      {section === "usage" && !usageEntries.length ? <EmptyState icon="list-outline" title="No activity entries yet" description="Save your first activity entry to build today's summary." /> : null}
      {section === "usage" && usageEntries.length
        ? usageEntries.slice(0, 5).map((entry) => (
            <EntryRow
              key={entry.id}
              title={entry.appName}
              meta={`${entry.minutes} min - ${entry.category}`}
              note={`Manual entry - Saved ${formatShortDate(entry.createdAt)} - Marked ${entry.tone} by you`}
              pillLabel={entry.tone}
              pillTone={entry.tone === "productive" ? "positive" : "warning"}
              actions={[
                { label: "Edit", onPress: () => onEditUsage(entry) },
                { label: "Delete", onPress: () => onDeleteUsage(entry.id), tone: "danger" },
              ]}
            />
          ))
        : null}

      {section === "sleep" && !sleepEntries.length ? <EmptyState icon="moon-outline" title="No sleep entries yet" description="Save a bedtime and wake time to start your weekly sleep context." /> : null}
      {section === "sleep" && sleepEntries.length
        ? sleepEntries.slice(0, 5).map((entry) => (
            <EntryRow
              key={entry.id}
              title={`${entry.hours}h sleep`}
              meta={`${entry.sleepStart} to ${entry.sleepEnd}`}
              note={`Manual sleep entry - Saved ${formatShortDate(entry.createdAt)}`}
              pillLabel="sleep"
              pillTone="neutral"
              actions={[
                { label: "Edit", onPress: () => onEditSleep(entry) },
                { label: "Delete", onPress: () => onDeleteSleep(entry.id), tone: "danger" },
              ]}
            />
          ))
        : null}

      {section === "typing" && !typingEntries.length ? <EmptyState icon="create-outline" title="No typing samples yet" description="Save one short in-app writing sample to begin the typing trend." /> : null}
      {section === "typing" && typingEntries.length
        ? typingEntries.slice(0, 5).map((entry) => (
            <EntryRow
              key={entry.id}
              title={`${entry.wpm} WPM`}
              meta={`${entry.words} words - ${entry.seconds} seconds`}
              note={`Saved ${formatShortDate(entry.createdAt)} - Speed metrics only`}
              pillLabel="typing"
              pillTone="neutral"
              actions={[{ label: "Delete", onPress: () => onDeleteTyping(entry.id), tone: "danger" }]}
            />
          ))
        : null}
    </SurfaceCard>
  );
}
