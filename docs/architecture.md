# Architecture Notes

## System Overview

The MVP uses a three-part architecture:

1. Flutter mobile client for consent, focus tracking, dashboards, and settings
2. Node.js API for ingesting usage, sleep, and focus events
3. Python analytics worker for daily aggregation, clustering, and recommendations

## High-Level Flow

```text
Mobile App
  -> Collects consented usage, sleep, focus, and in-app typing metrics
  -> Sends events to Node API

Node API
  -> Validates payloads
  -> Stores event documents in Firestore
  -> Exposes dashboard and insight summaries

Python Analytics
  -> Reads aggregated behavior data
  -> Computes rolling trends, clusters, and recommendations
  -> Writes weekly insight payloads back to the database
```

## Data Model

### user_profiles

- `userId`
- `workHours`
- `timezone`
- `consent`
- `categoryOverrides`

### usage_events

- `userId`
- `startedAt`
- `endedAt`
- `packageName`
- `displayName`
- `category`
- `productive`
- `source`

### focus_sessions

- `userId`
- `startedAt`
- `endedAt`
- `plannedMinutes`
- `completedMinutes`
- `label`
- `status`

### sleep_entries

- `userId`
- `sleepStart`
- `sleepEnd`
- `source`

### weekly_insights

- `userId`
- `weekStart`
- `metrics`
- `clusters`
- `insights`
- `recommendations`

## Native Tracking Notes

### Android

- Use a platform channel to bridge Flutter to `UsageStatsManager`
- Ask for usage-access permission only after the user enables tracking
- Upload aggregate usage sessions, not raw event streams, when possible

### iOS

- Use Screen Time / Family Controls only if entitlement approval is granted
- If unavailable, fall back to manual focus tracking and self-reported summaries

## Security Notes

- Use Firebase Authentication bearer tokens on API calls
- Validate ownership of all event writes
- Encrypt data in transit and at rest
- Keep raw event retention shorter than aggregated insight retention
