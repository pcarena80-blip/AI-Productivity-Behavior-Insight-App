import "dart:async";

import "package:flutter/material.dart";

import "../../core/models/app_models.dart";
import "../../core/services/mock_tracking_repository.dart";
import "../../core/theme/app_theme.dart";

class FocusModeScreen extends StatefulWidget {
  const FocusModeScreen({super.key, required this.repository});

  final TrackingRepository repository;

  @override
  State<FocusModeScreen> createState() => _FocusModeScreenState();
}

class _FocusModeScreenState extends State<FocusModeScreen> {
  final TextEditingController _controller = TextEditingController(text: "Deep work");

  Timer? _timer;
  bool _isRunning = false;
  int _remainingSeconds = 25 * 60;
  List<FocusSession> _sessions = const [];

  @override
  void initState() {
    super.initState();
    widget.repository.fetchFocusSessions().then((sessions) {
      if (!mounted) {
        return;
      }
      setState(() {
        _sessions = sessions;
      });
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _controller.dispose();
    super.dispose();
  }

  void _startTimer() {
    if (_isRunning) {
      return;
    }

    setState(() {
      _isRunning = true;
    });

    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_remainingSeconds == 0) {
        _completeSession();
        return;
      }

      setState(() {
        _remainingSeconds -= 1;
      });
    });
  }

  void _pauseTimer() {
    _timer?.cancel();
    setState(() {
      _isRunning = false;
    });
  }

  void _resetTimer() {
    _pauseTimer();
    setState(() {
      _remainingSeconds = 25 * 60;
    });
  }

  void _completeSession() {
    _timer?.cancel();
    final label = _controller.text.trim().isEmpty ? "Deep work" : _controller.text.trim();

    setState(() {
      _isRunning = false;
      _remainingSeconds = 25 * 60;
      _sessions = [
        FocusSession(
          id: DateTime.now().millisecondsSinceEpoch.toString(),
          label: label,
          plannedMinutes: 25,
          completedMinutes: 25,
          status: FocusSessionStatus.completed,
        ),
        ..._sessions,
      ];
    });
  }

  @override
  Widget build(BuildContext context) {
    final minutes = (_remainingSeconds ~/ 60).toString().padLeft(2, "0");
    final seconds = (_remainingSeconds % 60).toString().padLeft(2, "0");
    final completedToday = _sessions.where((session) => session.status == FocusSessionStatus.completed).length;

    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 120),
        children: [
          Text("Focus mode", style: Theme.of(context).textTheme.headlineMedium),
          const SizedBox(height: 8),
          Text(
            "A low-noise workspace for deliberate sessions. No extra tracking beyond the timer and your chosen label.",
            style: Theme.of(context).textTheme.bodyMedium,
          ),
          const SizedBox(height: 20),
          Card(
            color: const Color(0xFF1B1F1D),
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    "Current session",
                    style: TextStyle(color: Colors.white70, fontSize: 14),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    "$minutes:$seconds",
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 54,
                      fontWeight: FontWeight.w700,
                      letterSpacing: -2,
                    ),
                  ),
                  const SizedBox(height: 18),
                  TextField(
                    controller: _controller,
                    style: const TextStyle(color: Colors.white),
                    decoration: InputDecoration(
                      filled: true,
                      fillColor: Colors.white.withOpacity(0.08),
                      hintText: "What are you working on?",
                      hintStyle: const TextStyle(color: Colors.white54),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(18),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                  const SizedBox(height: 18),
                  Row(
                    children: [
                      Expanded(
                        child: FilledButton(
                          onPressed: _isRunning ? null : _startTimer,
                          child: const Text("Start"),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: FilledButton.tonal(
                          onPressed: _isRunning ? _pauseTimer : _resetTimer,
                          style: FilledButton.styleFrom(
                            backgroundColor: Colors.white.withOpacity(0.12),
                            foregroundColor: Colors.white,
                          ),
                          child: Text(_isRunning ? "Pause" : "Reset"),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 18),
          Row(
            children: [
              Expanded(child: _SummaryCard(title: "Completed today", value: "$completedToday")),
              const SizedBox(width: 12),
              const Expanded(child: _SummaryCard(title: "Target block", value: "25 min")),
            ],
          ),
          const SizedBox(height: 18),
          Text("Session history", style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 12),
          for (final session in _sessions) ...[
            Card(
              child: ListTile(
                contentPadding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
                title: Text(session.label),
                subtitle: Text("${session.completedMinutes}/${session.plannedMinutes} minutes"),
                trailing: _StatusChip(status: session.status),
              ),
            ),
            const SizedBox(height: 12),
          ],
        ],
      ),
    );
  }
}

class _SummaryCard extends StatelessWidget {
  const _SummaryCard({required this.title, required this.value});

  final String title;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 8),
            Text(value, style: Theme.of(context).textTheme.titleLarge),
          ],
        ),
      ),
    );
  }
}

class _StatusChip extends StatelessWidget {
  const _StatusChip({required this.status});

  final FocusSessionStatus status;

  @override
  Widget build(BuildContext context) {
    final (label, color) = switch (status) {
      FocusSessionStatus.completed => ("Completed", AppTheme.positive),
      FocusSessionStatus.interrupted => ("Interrupted", AppTheme.warning),
      FocusSessionStatus.planned => ("Planned", AppTheme.moss),
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: color.withOpacity(0.12),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Text(
        label,
        style: TextStyle(color: color, fontWeight: FontWeight.w600),
      ),
    );
  }
}
