import "package:flutter/material.dart";

import "../../core/services/mock_tracking_repository.dart";

class PrivacyConsentScreen extends StatefulWidget {
  const PrivacyConsentScreen({
    super.key,
    required this.repository,
    required this.nextScreenBuilder,
  });

  final TrackingRepository repository;
  final WidgetBuilder nextScreenBuilder;

  @override
  State<PrivacyConsentScreen> createState() => _PrivacyConsentScreenState();
}

class _PrivacyConsentScreenState extends State<PrivacyConsentScreen> {
  bool _usageTracking = true;
  bool _sleepSync = false;
  bool _analytics = true;
  bool _confirmed = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(20, 24, 20, 24),
          children: [
            Text("AI Productivity & Behavior Insight App", style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 8),
            Text("Consent comes first.", style: Theme.of(context).textTheme.headlineMedium),
            const SizedBox(height: 12),
            Text(
              "This app measures only the behavior signals described below. It does not log message content, raw keystrokes, or hidden activity.",
              style: Theme.of(context).textTheme.bodyLarge,
            ),
            const SizedBox(height: 24),
            _ConsentTile(
              title: "Usage tracking",
              subtitle: "Collect app-duration totals and screen-active time where your OS allows it.",
              value: _usageTracking,
              onChanged: (value) => setState(() => _usageTracking = value),
            ),
            const SizedBox(height: 12),
            _ConsentTile(
              title: "Sleep input",
              subtitle: "Allow manual sleep entry and optional wearable sync.",
              value: _sleepSync,
              onChanged: (value) => setState(() => _sleepSync = value),
            ),
            const SizedBox(height: 12),
            _ConsentTile(
              title: "Insight generation",
              subtitle: "Use collected metrics to produce weekly trends and recommendations.",
              value: _analytics,
              onChanged: (value) => setState(() => _analytics = value),
            ),
            const SizedBox(height: 18),
            CheckboxListTile(
              value: _confirmed,
              controlAffinity: ListTileControlAffinity.leading,
              contentPadding: EdgeInsets.zero,
              onChanged: (value) => setState(() => _confirmed = value ?? false),
              title: const Text("I understand what data is collected and how it is used."),
            ),
            const SizedBox(height: 20),
            FilledButton(
              onPressed: _confirmed ? _continue : null,
              child: const Text("Continue to dashboard"),
            ),
            const SizedBox(height: 12),
            Text(
              "You can change these choices later in Settings. Optional features remain disabled until you grant platform permissions.",
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ],
        ),
      ),
    );
  }

  void _continue() {
    Navigator.of(context).pushReplacement(
      MaterialPageRoute<void>(
        builder: widget.nextScreenBuilder,
      ),
    );
  }
}

class _ConsentTile extends StatelessWidget {
  const _ConsentTile({
    required this.title,
    required this.subtitle,
    required this.value,
    required this.onChanged,
  });

  final String title;
  final String subtitle;
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: SwitchListTile(
        value: value,
        onChanged: onChanged,
        contentPadding: const EdgeInsets.symmetric(horizontal: 18, vertical: 6),
        title: Text(title, style: Theme.of(context).textTheme.titleMedium),
        subtitle: Text(subtitle),
      ),
    );
  }
}
