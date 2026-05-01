enum InsightSeverity { positive, neutral, warning }

enum FocusSessionStatus { planned, completed, interrupted }

class AppUsageEntry {
  const AppUsageEntry({
    required this.name,
    required this.category,
    required this.minutes,
    required this.productive,
  });

  final String name;
  final String category;
  final int minutes;
  final bool productive;
}

class DailySummary {
  const DailySummary({
    required this.screenMinutes,
    required this.productiveMinutes,
    required this.distractingMinutes,
    required this.typingWpm,
    required this.sleepHours,
    required this.focusSessionsCompleted,
    required this.focusStreakDays,
  });

  final int screenMinutes;
  final int productiveMinutes;
  final int distractingMinutes;
  final int typingWpm;
  final double sleepHours;
  final int focusSessionsCompleted;
  final int focusStreakDays;

  double get productivityRatio {
    final denominator = productiveMinutes + distractingMinutes;
    if (denominator == 0) {
      return 0;
    }
    return productiveMinutes / denominator;
  }
}

class TrendPoint {
  const TrendPoint({
    required this.dayLabel,
    required this.productiveMinutes,
    required this.distractingMinutes,
  });

  final String dayLabel;
  final int productiveMinutes;
  final int distractingMinutes;
}

class BehaviorCluster {
  const BehaviorCluster({
    required this.title,
    required this.description,
    required this.traits,
  });

  final String title;
  final String description;
  final List<String> traits;
}

class Insight {
  const Insight({
    required this.title,
    required this.detail,
    required this.severity,
  });

  final String title;
  final String detail;
  final InsightSeverity severity;
}

class FocusSession {
  const FocusSession({
    required this.id,
    required this.label,
    required this.plannedMinutes,
    required this.completedMinutes,
    required this.status,
  });

  final String id;
  final String label;
  final int plannedMinutes;
  final int completedMinutes;
  final FocusSessionStatus status;
}

class DashboardSnapshot {
  const DashboardSnapshot({
    required this.summary,
    required this.topApps,
    required this.todayRecommendation,
  });

  final DailySummary summary;
  final List<AppUsageEntry> topApps;
  final String todayRecommendation;
}

class InsightsSnapshot {
  const InsightsSnapshot({
    required this.trend,
    required this.clusters,
    required this.insights,
    required this.recommendations,
  });

  final List<TrendPoint> trend;
  final List<BehaviorCluster> clusters;
  final List<Insight> insights;
  final List<String> recommendations;
}
