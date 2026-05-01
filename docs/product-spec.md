# AI Productivity & Behavior Insight App

## Phase 1: Problem Definition

### Problem Statement

Knowledge workers often know they are spending too much time on distracting apps or working at inconsistent hours, but they do not have a trustworthy, privacy-conscious system that turns everyday device behavior into clear, useful feedback.

This app solves a narrow and realistic problem:

- Measure how time is spent across apps and focus sessions
- Compare productive and distracting usage patterns over time
- Show whether sleep input and typing-speed trends correlate with focus quality
- Turn those observations into practical habit recommendations

The app does not attempt to diagnose health conditions or infer mental illness. It stays within observable behavior and user-provided context.

### Target Users

- Freelancers managing their own schedules without external structure
- Remote workers balancing meetings, asynchronous work, and distractions
- Professionals who want lightweight performance insights without invasive monitoring

### Why Current Solutions Are Insufficient

Tools like Screen Time and Digital Wellbeing are useful, but limited for this use case:

- They mostly report raw time totals, not work-pattern interpretation
- They do not combine app usage, focus sessions, sleep input, and typing trends in one workflow
- They rarely distinguish between productive and distracting app categories in a customizable way
- They provide weak weekly coaching compared with a task-oriented productivity product
- They are OS-specific and do not provide a portable product layer for freelancers across devices

## Phase 2: Core Features (Realistic Only)

### Capability Matrix

| Feature | Android MVP | iOS MVP | Notes |
| --- | --- | --- | --- |
| Screen usage tracking | Supported through Usage Access permission and native integration | Limited; depends on Screen Time / Family Controls authorization and Apple entitlement approval | Ship Android-first automation, iOS reduced mode if entitlement is unavailable |
| App usage categorization | Supported | Supported only when app identity data is available | Categories are user-editable, not hard-coded forever |
| Typing activity trends | In-app typing speed only in MVP | In-app typing speed only in MVP | No keystroke content stored |
| Sleep pattern input | Manual entry and Health Connect integration | Manual entry and HealthKit integration | Wearable support is opt-in |
| Focus session tracking | Fully supported | Fully supported | App-owned timer and session logs |

### 1. Screen Usage Tracking

What the app records:

- Total screen-active minutes by day
- Foreground-app usage duration where the OS permits it
- Session start and end timestamps

Why this is feasible:

- Android exposes aggregate usage through official APIs with explicit permission
- iOS offers more limited access and may require special entitlement review

### 2. App Usage Categorization

What the app does:

- Groups apps into categories such as work, communication, learning, entertainment, and social
- Lets the user mark apps as productive, neutral, or distracting
- Computes productive ratio, distraction spikes, and category drift week over week

Why this is feasible:

- Categorization can be done with a local rules table plus user overrides
- It does not require invasive content inspection

### 3. Typing Activity Tracking

What the app records:

- Typing speed trend in words per minute
- Active typing minutes
- In-app typing streaks during focus blocks

What it does not record:

- Raw keystrokes
- Message content
- Passwords

Why this is feasible:

- The app can measure typing speed inside its own note, reflection, or focus-session text fields
- System-wide keylogging is not appropriate for an MVP and is intentionally excluded

### 4. Sleep Pattern Input

Supported inputs:

- Manual bedtime and wake time entry
- Optional sync from Health Connect on Android
- Optional sync from HealthKit on iOS

Why this is feasible:

- Both manual entry and health-platform reads are common, permission-based flows
- The app uses sleep as context for behavior summaries, not medical interpretation

### 5. Focus Session Tracking

What the app provides:

- Pomodoro-style timers
- Deep-work session history
- Completion streaks
- Session tags such as writing, coding, admin, and meetings

Why this is feasible:

- Focus timers are app-owned functionality with no OS dependency

### Explicitly Excluded

- Medical diagnosis
- Guaranteed prediction of future performance
- Claims of detecting depression, burnout, ADHD, or other mental-health conditions

## Phase 3: AI Component (Factual)

### AI Scope

AI is used only for:

- Pattern detection across daily and weekly time-series features
- Behavior clustering to group similar workdays
- Recommendation generation based on observed trends

### Appropriate Model Types

Recommended MVP approach:

- Time-series feature engineering with rolling averages and deltas
- Unsupervised clustering such as k-means on daily behavior vectors
- Rule-based or lightweight ML recommendation ranking

Why this is appropriate:

- The dataset is small and tabular in an MVP
- Users need interpretable insights more than opaque predictions
- Lightweight models are easier to audit and explain

### Required Data

- Daily productive minutes
- Daily distracting minutes
- App-category usage totals
- Focus sessions completed and abandoned
- Sleep duration input
- In-app typing speed trend
- Optional meeting load or calendar density in a later version

### Example Outputs

- "Your productive-app ratio is strongest on days with 7+ hours of sleep."
- "Distraction time increases after 3 PM on days with fewer than 2 completed focus sessions."
- "Cluster B days show short focus blocks and high context switching; consider shorter planned sessions."

## Phase 4: UX/UI Design

### Design Direction

The product should feel calm, premium, and legible, combining the restraint of Apple Health with the clarity of Notion dashboards.

Design principles:

- Large, readable metrics
- Soft contrast instead of heavy borders
- Sparse motion
- Explain every chart in plain language

### Color Scheme

- Background: `#F6F5F2`
- Surface: `#FFFFFF`
- Primary accent: `#5D7C6F`
- Secondary accent: `#E88F72`
- Text: `#161616`
- Muted text: `#667085`
- Positive state: `#2F6B4F`
- Warning state: `#B36A3C`

### Dashboard Screen Wireframe

- Top header with greeting and current-day score
- Hero card with total productive time, distraction time, and focus streak
- Horizontal metric cards for screen time, typing trend, sleep, and focus sessions
- App-category breakdown list
- "Today’s recommendation" card at the bottom

### Weekly Insights Screen Wireframe

- Week selector
- Trend section with productive vs distracting time over seven days
- Behavior clusters section showing common day types
- Insight cards explaining patterns in plain language
- Recommendation list ordered by likely impact

### Focus Mode Screen Wireframe

- Large timer in the center
- Start, pause, and complete controls
- Session intention input
- Current streak and today’s completed sessions
- Low-stimulation screen with minimal navigation noise

### UX Flow

1. Onboarding explains data use and asks for explicit consent.
2. User selects tracking permissions available on their platform.
3. User customizes app categories and work hours.
4. Dashboard shows same-day metrics after data collection begins.
5. Weekly insights unlock after enough data exists.
6. Focus mode is accessible at any time from bottom navigation.

## Phase 5: Tech Stack

### Recommended Stack

- Frontend: Flutter
- Backend: Node.js API deployed on Cloud Run or Firebase Functions
- AI/Analytics: Python worker or scheduled job
- Database: Firestore for MVP event storage
- Authentication: Firebase Authentication

### Why This Stack Is Realistic

- Flutter provides one codebase for Android and iOS with strong UI consistency
- Node.js is well suited for mobile APIs, auth middleware, and webhook-style integrations
- Python is a practical choice for feature engineering and lightweight analytics jobs
- Firestore accelerates MVP delivery with flexible event documents and real-time reads

### Scaling Path

If analytics become more relational or query-heavy:

- Keep mobile frontend in Flutter
- Move event warehouse and reporting workloads to PostgreSQL or BigQuery
- Keep Python analytics as a separate service

## Phase 6: Privacy & Ethics (Critical)

### Data Collected

Collected only with clear user consent:

- App usage duration and timestamps where the platform allows it
- User-edited app category labels
- In-app typing speed metrics only
- Focus session start and end times
- Sleep entries, manual or wearable-derived
- Basic account profile and settings

Not collected:

- Message content
- Raw keystrokes
- Clipboard data
- Contacts
- Audio recordings
- Hidden background surveillance outside the described permissions

### Consent Model

- Permission requests are shown only when a feature needs them
- The onboarding screen explains each data type in plain language
- Users can disable any optional data source at any time
- Export and delete-account actions must be available in settings

### No Hidden Tracking

- The app must not use undisclosed accessibility features for surveillance
- Any native usage tracking module must be documented in the privacy notice
- Background collection is limited to what the user explicitly enables

### GDPR Considerations

To support European users:

- Use explicit consent for optional analytics collection
- Provide purpose-specific notices for each data type
- Support data export and deletion
- Minimize retention windows for raw event logs
- Store only what is necessary for the stated purpose
- Maintain processor agreements for cloud vendors

## Phase 7: MVP Development Plan

### Week 1

- Finalize product scope and platform capability matrix
- Build onboarding, consent, dashboard shell, and focus timer UI
- Implement Android usage-tracking proof of concept
- Implement manual sleep input

### Week 2

- Add backend API and Firestore persistence
- Store usage events, focus sessions, and sleep entries
- Build dashboard summaries and weekly aggregation jobs
- Add editable app categorization

### Week 3

- Add Python analytics job for clustering and recommendations
- Surface weekly insight cards in the app
- Add privacy settings, export stub, and delete-account flow
- Run internal QA on permissions, empty states, and data gaps

## Phase 8: Code Structure

### Folder Structure

```text
docs/
  architecture.md
  product-spec.md

mobile/flutter_app/
  pubspec.yaml
  lib/
    app/
      app.dart
    core/
      models/
      services/
      theme/
    features/
      dashboard/
      focus/
      insights/
      onboarding/
    main.dart

backend/node_api/
  package.json
  src/
    data/
      mock_store.js
    server.js

analytics/python/
  src/
    behavior_insights.py
```

### API Structure

Base path: `/v1`

- `GET /health`
- `GET /v1/dashboard/:userId`
- `GET /v1/insights/:userId?window=weekly`
- `POST /v1/usage-events`
- `POST /v1/focus-sessions`
- `POST /v1/sleep-entries`
- `POST /v1/recommendations`

## Phase 9: Sample Code

Sample code is included in this repository:

- Flutter app scaffold in `mobile/flutter_app/`
- Node API example in `backend/node_api/`
- Python analytics logic in `analytics/python/src/behavior_insights.py`

## Phase 10: Limitations (Mandatory)

### What This App Cannot Do

- It cannot diagnose medical, cognitive, or psychological conditions
- It cannot guarantee that a recommendation will improve productivity
- It cannot accurately infer intent from app usage alone
- It cannot reliably track system-wide typing on iOS and should not attempt hidden keylogging
- It cannot provide full iOS app-usage visibility without Apple-approved entitlements

### Where Accuracy Is Limited

- Productive vs distracting labels are partly subjective
- Sleep correlations are only as good as the input quality
- Small datasets can create unstable recommendations in the first one to two weeks
- Shared-device usage can distort results
- Work done in one app can still be distracting depending on context

### Honest Product Positioning

This app is best described as a privacy-conscious behavior insights product, not an intelligence system that understands a user’s mental state.
