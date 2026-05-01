import { useState } from "react";
import { ScrollView } from "react-native";
import EmptyState from "../../components/EmptyState";
import PageHeader from "../../components/PageHeader";
import { layout } from "../../theme";
import { buildWeeklySummary } from "../../utils/metrics";
import WeeklyCoverageCard from "./components/WeeklyCoverageCard";
import WeeklyDailyBalanceSection from "./components/WeeklyDailyBalanceSection";
import WeeklyInsightsSection from "./components/WeeklyInsightsSection";
import WeeklyRangeSwitcher from "./components/WeeklyRangeSwitcher";
import WeeklySummarySection from "./components/WeeklySummarySection";

export default function WeeklyScreen({ state, onNavigate }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const anchorDate = new Date();
  anchorDate.setDate(anchorDate.getDate() - weekOffset * 7);
  const summary = buildWeeklySummary(state, anchorDate);

  return (
    <ScrollView contentContainerStyle={{ padding: layout.pagePadding, paddingBottom: 120 }}>
      <PageHeader eyebrow="Weekly" title={weekOffset === 0 ? "This week" : "Past week"} description="Everything on this screen is calculated only from the entries saved in the selected 7-day range." />

      <WeeklyRangeSwitcher rangeLabel={summary.rangeLabel} loggedDayCount={summary.loggedDayCount} weekOffset={weekOffset} onPrevious={() => setWeekOffset((current) => current + 1)} onNext={() => setWeekOffset((current) => Math.max(current - 1, 0))} />
      <WeeklyCoverageCard summary={summary} />
      <WeeklySummarySection cards={summary.summaryCards} />

      {!summary.loggedDayCount ? (
        <EmptyState icon="calendar-outline" title="No data in this range yet" description="Save one activity, sleep entry, typing sample, or focus session to populate the weekly view." actionLabel="Add activity" onAction={() => onNavigate("log")} />
      ) : (
        <>
          <WeeklyDailyBalanceSection summary={summary} onNavigate={onNavigate} />
          <WeeklyInsightsSection notes={summary.notes} />
        </>
      )}
    </ScrollView>
  );
}
