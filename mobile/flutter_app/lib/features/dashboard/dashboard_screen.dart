import "package:flutter/material.dart";

import "../../core/models/app_models.dart";
import "../../core/services/mock_tracking_repository.dart";
import "../../core/theme/app_theme.dart";

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key, required this.repository});

  final TrackingRepository repository;

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  late final Future<DashboardSnapshot> _future;

  @override
  void initState() {
    super.initState();
    _future = widget.repository.fetchDashboardSnapshot();
  }

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<DashboardSnapshot>(
      future: _future,
      builder: (context, snapshot) {
        if (!snapshot.hasData) {
          return const Center(child: CircularProgressIndicator());
        }

        final data = snapshot.data!;
        final summary = data.summary;

        return SafeArea(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
            children: [
              Text("Monday overview", style: Theme.of(context).textTheme.bodyMedium),
              const SizedBox(height: 6),
              Text("Your focus quality is stable today.", style: Theme.of(context).textTheme.headlineMedium),
              const SizedBox(height: 20),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Productive ratio", style: Theme.of(context).textTheme.bodyMedium),
                      const SizedBox(height: 8),
                      Text(
                        "${(summary.productivityRatio * 100).round()}%",
                        style: Theme.of(context).textTheme.headlineMedium,
                      ),
                      const SizedBox(height: 12),
                      Wrap(
                        spacing: 12,
                        runSpacing: 12,
                        children: [
                          _StatPill(label: "Productive", value: "${summary.productiveMinutes}m", accent: AppTheme.positive),
                          _StatPill(label: "Distracting", value: "${summary.distractingMinutes}m", accent: AppTheme.warning),
                          _StatPill(label: "Streak", value: "${summary.focusStreakDays} days", accent: AppTheme.moss),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 18),
              GridView.count(
                crossAxisCount: 2,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisSpacing: 14,
                mainAxisSpacing: 14,
                childAspectRatio: 1.25,
                children: [
                  _MetricCard(title: "Screen time", value: "${summary.screenMinutes}m", subtitle: "Active device use"),
                  _MetricCard(title: "Typing trend", value: "${summary.typingWpm} wpm", subtitle: "In-app average"),
                  _MetricCard(title: "Sleep", value: "${summary.sleepHours.toStringAsFixed(1)}h", subtitle: "Manual or wearable"),
                  _MetricCard(title: "Focus sessions", value: "${summary.focusSessionsCompleted}", subtitle: "Completed today"),
                ],
              ),
              const SizedBox(height: 18),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Top apps", style: Theme.of(context).textTheme.titleMedium),
                      const SizedBox(height: 14),
                      for (final app in data.topApps) ...[
                        _AppUsageRow(entry: app),
                        const SizedBox(height: 12),
                      ],
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 18),
              Card(
                color: const Color(0xFFEFE8DF),
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Today’s recommendation", style: Theme.of(context).textTheme.titleMedium),
                      const SizedBox(height: 10),
                      Text(data.todayRecommendation, style: Theme.of(context).textTheme.bodyLarge),
                    ],
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}

class _MetricCard extends StatelessWidget {
  const _MetricCard({
    required this.title,
    required this.value,
    required this.subtitle,
  });

  final String title;
  final String value;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(title, style: Theme.of(context).textTheme.bodyMedium),
            Text(value, style: Theme.of(context).textTheme.titleLarge),
            Text(subtitle, style: Theme.of(context).textTheme.bodyMedium),
          ],
        ),
      ),
    );
  }
}

class _AppUsageRow extends StatelessWidget {
  const _AppUsageRow({required this.entry});

  final AppUsageEntry entry;

  @override
  Widget build(BuildContext context) {
    final accent = entry.productive ? AppTheme.positive : AppTheme.warning;

    return Row(
      children: [
        Container(
          height: 42,
          width: 42,
          decoration: BoxDecoration(
            color: accent.withOpacity(0.12),
            borderRadius: BorderRadius.circular(14),
          ),
          child: Icon(entry.productive ? Icons.work_outline : Icons.movie_outlined, color: accent),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(entry.name, style: Theme.of(context).textTheme.titleMedium),
              Text(entry.category, style: Theme.of(context).textTheme.bodyMedium),
            ],
          ),
        ),
        Text("${entry.minutes}m", style: Theme.of(context).textTheme.titleMedium),
      ],
    );
  }
}

class _StatPill extends StatelessWidget {
  const _StatPill({
    required this.label,
    required this.value,
    required this.accent,
  });

  final String label;
  final String value;
  final Color accent;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      decoration: BoxDecoration(
        color: accent.withOpacity(0.12),
        borderRadius: BorderRadius.circular(18),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: Theme.of(context).textTheme.bodyMedium),
          const SizedBox(height: 4),
          Text(value, style: Theme.of(context).textTheme.titleMedium),
        ],
      ),
    );
  }
}
