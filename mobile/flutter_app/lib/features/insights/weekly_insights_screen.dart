import "package:flutter/material.dart";

import "../../core/models/app_models.dart";
import "../../core/services/mock_tracking_repository.dart";
import "../../core/theme/app_theme.dart";

class WeeklyInsightsScreen extends StatefulWidget {
  const WeeklyInsightsScreen({super.key, required this.repository});

  final TrackingRepository repository;

  @override
  State<WeeklyInsightsScreen> createState() => _WeeklyInsightsScreenState();
}

class _WeeklyInsightsScreenState extends State<WeeklyInsightsScreen> {
  late final Future<InsightsSnapshot> _future;

  @override
  void initState() {
    super.initState();
    _future = widget.repository.fetchInsightsSnapshot();
  }

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<InsightsSnapshot>(
      future: _future,
      builder: (context, snapshot) {
        if (!snapshot.hasData) {
          return const Center(child: CircularProgressIndicator());
        }

        final data = snapshot.data!;
        final maxValue = data.trend
            .map((point) => point.productiveMinutes + point.distractingMinutes)
            .fold<int>(1, (current, next) => next > current ? next : current);

        return SafeArea(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
            children: [
              Text("Weekly insights", style: Theme.of(context).textTheme.headlineMedium),
              const SizedBox(height: 8),
              Text(
                "Plain-language summaries based on behavior you explicitly allowed the app to collect.",
                style: Theme.of(context).textTheme.bodyMedium,
              ),
              const SizedBox(height: 20),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Productive vs distracting time", style: Theme.of(context).textTheme.titleMedium),
                      const SizedBox(height: 18),
                      for (final point in data.trend) ...[
                        _TrendBar(point: point, maxValue: maxValue),
                        const SizedBox(height: 14),
                      ],
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 18),
              Text("Behavior clusters", style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 12),
              for (final cluster in data.clusters) ...[
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(18),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(cluster.title, style: Theme.of(context).textTheme.titleMedium),
                        const SizedBox(height: 8),
                        Text(cluster.description, style: Theme.of(context).textTheme.bodyLarge),
                        const SizedBox(height: 12),
                        Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          children: cluster.traits.map((trait) => Chip(label: Text(trait))).toList(),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 12),
              ],
              const SizedBox(height: 6),
              Text("Insights", style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 12),
              for (final insight in data.insights) ...[
                _InsightCard(insight: insight),
                const SizedBox(height: 12),
              ],
              const SizedBox(height: 6),
              Text("Recommended next steps", style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 12),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(18),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      for (final recommendation in data.recommendations) ...[
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Padding(
                              padding: EdgeInsets.only(top: 4),
                              child: Icon(Icons.arrow_circle_right_outlined, size: 18, color: AppTheme.moss),
                            ),
                            const SizedBox(width: 10),
                            Expanded(child: Text(recommendation, style: Theme.of(context).textTheme.bodyLarge)),
                          ],
                        ),
                        const SizedBox(height: 12),
                      ],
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

class _TrendBar extends StatelessWidget {
  const _TrendBar({required this.point, required this.maxValue});

  final TrendPoint point;
  final int maxValue;

  @override
  Widget build(BuildContext context) {
    final productiveFlex = point.productiveMinutes;
    final distractingFlex = point.distractingMinutes;
    final remainingFlex = (maxValue - productiveFlex - distractingFlex).clamp(0, maxValue).toInt();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(point.dayLabel, style: Theme.of(context).textTheme.titleMedium),
            Text(
              "${point.productiveMinutes}m productive / ${point.distractingMinutes}m distracting",
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(999),
          child: SizedBox(
            height: 12,
            child: Row(
              children: [
                if (productiveFlex > 0)
                  Expanded(flex: productiveFlex, child: const ColoredBox(color: AppTheme.positive)),
                if (distractingFlex > 0)
                  Expanded(flex: distractingFlex, child: const ColoredBox(color: AppTheme.clay)),
                if (remainingFlex > 0)
                  Expanded(flex: remainingFlex, child: const ColoredBox(color: Color(0xFFE8E6E0))),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _InsightCard extends StatelessWidget {
  const _InsightCard({required this.insight});

  final Insight insight;

  @override
  Widget build(BuildContext context) {
    final color = switch (insight.severity) {
      InsightSeverity.warning => AppTheme.warning,
      InsightSeverity.positive => AppTheme.positive,
      InsightSeverity.neutral => AppTheme.moss,
    };

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              margin: const EdgeInsets.only(top: 4),
              height: 12,
              width: 12,
              decoration: BoxDecoration(color: color, shape: BoxShape.circle),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(insight.title, style: Theme.of(context).textTheme.titleMedium),
                  const SizedBox(height: 6),
                  Text(insight.detail, style: Theme.of(context).textTheme.bodyLarge),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
