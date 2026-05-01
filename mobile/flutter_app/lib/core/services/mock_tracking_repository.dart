import "../models/app_models.dart";

abstract class TrackingRepository {
  Future<DashboardSnapshot> fetchDashboardSnapshot();
  Future<InsightsSnapshot> fetchInsightsSnapshot();
  Future<List<FocusSession>> fetchFocusSessions();
}

class MockTrackingRepository implements TrackingRepository {
  @override
  Future<DashboardSnapshot> fetchDashboardSnapshot() async {
    await Future<void>.delayed(const Duration(milliseconds: 250));
    return const DashboardSnapshot(
      summary: DailySummary(
        screenMinutes: 478,
        productiveMinutes: 289,
        distractingMinutes: 96,
        typingWpm: 52,
        sleepHours: 7.2,
        focusSessionsCompleted: 4,
        focusStreakDays: 5,
      ),
      topApps: [
        AppUsageEntry(name: "VS Code", category: "Work", minutes: 162, productive: true),
        AppUsageEntry(name: "Chrome", category: "Research", minutes: 101, productive: true),
        AppUsageEntry(name: "Slack", category: "Communication", minutes: 74, productive: true),
        AppUsageEntry(name: "YouTube", category: "Entertainment", minutes: 41, productive: false),
      ],
      todayRecommendation: "Protect a 50-minute deep-work block before lunch.",
    );
  }

  @override
  Future<InsightsSnapshot> fetchInsightsSnapshot() async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    return const InsightsSnapshot(
      trend: [
        TrendPoint(dayLabel: "Mon", productiveMinutes: 260, distractingMinutes: 88),
        TrendPoint(dayLabel: "Tue", productiveMinutes: 210, distractingMinutes: 118),
        TrendPoint(dayLabel: "Wed", productiveMinutes: 302, distractingMinutes: 74),
        TrendPoint(dayLabel: "Thu", productiveMinutes: 174, distractingMinutes: 126),
        TrendPoint(dayLabel: "Fri", productiveMinutes: 291, distractingMinutes: 82),
        TrendPoint(dayLabel: "Sat", productiveMinutes: 180, distractingMinutes: 96),
        TrendPoint(dayLabel: "Sun", productiveMinutes: 198, distractingMinutes: 72),
      ],
      clusters: [
        BehaviorCluster(
          title: "Deep Work Days",
          description: "Longer morning focus blocks and lower afternoon drift.",
          traits: ["7h+ sleep", "3-5 focus sessions", "Low entertainment usage"],
        ),
        BehaviorCluster(
          title: "Fragmented Days",
          description: "Higher messaging time and shorter task windows.",
          traits: ["<3 focus sessions", "High chat switching", "Late-day distraction rise"],
        ),
      ],
      insights: [
        Insight(
          title: "Late-day drift",
          detail: "Distraction rises after 3 PM on days with shorter sleep.",
          severity: InsightSeverity.warning,
        ),
        Insight(
          title: "Stable morning block",
          detail: "Your best productive ratio appears before noon.",
          severity: InsightSeverity.positive,
        ),
        Insight(
          title: "Typing trend is steady",
          detail: "In-app typing speed stayed within a healthy range this week.",
          severity: InsightSeverity.neutral,
        ),
      ],
      recommendations: [
        "Move the most demanding task into your first session of the day.",
        "Use a shorter 25-minute session after 3 PM to reduce attention decay.",
        "Reclassify or mute entertainment apps during focus blocks.",
      ],
    );
  }

  @override
  Future<List<FocusSession>> fetchFocusSessions() async {
    await Future<void>.delayed(const Duration(milliseconds: 220));
    return const [
      FocusSession(
        id: "1",
        label: "Project planning",
        plannedMinutes: 25,
        completedMinutes: 25,
        status: FocusSessionStatus.completed,
      ),
      FocusSession(
        id: "2",
        label: "Email cleanup",
        plannedMinutes: 25,
        completedMinutes: 12,
        status: FocusSessionStatus.interrupted,
      ),
      FocusSession(
        id: "3",
        label: "Client proposal",
        plannedMinutes: 50,
        completedMinutes: 50,
        status: FocusSessionStatus.completed,
      ),
    ];
  }
}
