# AI Productivity & Behavior Insight App

This repository contains a realistic MVP scaffold for a mobile application that helps freelancers, remote workers, and professionals understand how their screen habits, focus sessions, sleep input, and typing-speed trends relate to productivity.

The implementation is intentionally conservative:

- No medical or psychological diagnosis
- No hidden tracking
- No keystroke content collection
- No exaggerated AI claims
- Android-first automatic tracking, with reduced iOS capability where the platform is more restrictive

## Repository Layout

```text
docs/                  Product and architecture documentation
mobile/flutter_app/    Flutter mobile app scaffold and sample screens
backend/node_api/      Node.js API example with realistic endpoints
analytics/python/      Python behavior analysis and recommendation logic
```

## Recommended MVP Stack

- Frontend: Flutter
- Backend: Node.js on Cloud Run or Firebase Functions
- Database: Firestore for MVP event storage
- Analytics: Python worker for daily/weekly insights
- Auth: Firebase Authentication

## What Is Implemented Here

- Product specification covering all requested phases
- Architecture and API design
- Flutter sample screens for dashboard, weekly insights, focus mode, and consent
- Node.js sample API with usage, sleep, focus, and recommendation routes
- Python time-series and clustering sample logic

## Local Validation Performed

- Node.js runtime availability verified
- Python runtime availability verified
- Python analytics script can be executed locally
- Node.js server syntax can be checked locally

Flutter is not installed in this environment, so the Dart code is provided as a realistic scaffold but was not compiled here.

## Key Documents

- [Product Specification](D:/Desktop/AI%20Productivity%20%26%20Behavior%20Insight%20App/docs/product-spec.md)
- [Architecture Notes](D:/Desktop/AI%20Productivity%20%26%20Behavior%20Insight%20App/docs/architecture.md)
