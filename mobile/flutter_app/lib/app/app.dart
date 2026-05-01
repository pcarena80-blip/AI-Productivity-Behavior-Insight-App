import "package:flutter/material.dart";

import "../core/services/mock_tracking_repository.dart";
import "../core/theme/app_theme.dart";
import "../features/dashboard/dashboard_screen.dart";
import "../features/focus/focus_mode_screen.dart";
import "../features/insights/weekly_insights_screen.dart";
import "../features/onboarding/privacy_consent_screen.dart";

class ProductivityInsightApp extends StatelessWidget {
  const ProductivityInsightApp({super.key});

  @override
  Widget build(BuildContext context) {
    final repository = MockTrackingRepository();

    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: "AI Productivity & Behavior Insight App",
      theme: AppTheme.build(),
      home: PrivacyConsentScreen(
        repository: repository,
        nextScreenBuilder: (_) => AppShell(repository: repository),
      ),
    );
  }
}

class AppShell extends StatefulWidget {
  const AppShell({super.key, required this.repository});

  final TrackingRepository repository;

  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  int _currentIndex = 0;

  @override
  Widget build(BuildContext context) {
    final screens = [
      DashboardScreen(repository: widget.repository),
      WeeklyInsightsScreen(repository: widget.repository),
      FocusModeScreen(repository: widget.repository),
    ];

    return Scaffold(
      body: screens[_currentIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        backgroundColor: Colors.white,
        onDestinationSelected: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
        destinations: const [
          NavigationDestination(icon: Icon(Icons.dashboard_outlined), label: "Dashboard"),
          NavigationDestination(icon: Icon(Icons.insights_outlined), label: "Insights"),
          NavigationDestination(icon: Icon(Icons.timer_outlined), label: "Focus"),
        ],
      ),
    );
  }
}
