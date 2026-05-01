# Expo Go App

This folder contains an Expo Go-compatible frontend for the productivity tracker.

## Recommended Environment

- Node.js LTS
- Expo SDK 54
- Expo Go on a physical device

## Run It

1. Open a terminal in this folder.
2. Install dependencies:
   npm install
3. Start Expo:
   npx expo start --host lan
4. Open Expo Go on your phone.
5. Keep the phone and computer on the same Wi-Fi network.
6. Scan the QR code from the terminal or browser.

## What Works In Expo Go

- Local onboarding and consent flow
- Home dashboard based on saved data
- Segmented manual logging for activity, sleep, and typing samples
- Focus timer with local session saving
- Weekly summaries from saved entries
- Local persistence via AsyncStorage

## What Does Not Work In Expo Go

- Automatic Android app-usage tracking via UsageStatsManager
- iOS Screen Time / Family Controls integrations
- Background native behavior collection
- Cross-device sync or cloud backup

This build is a truthful manual tracker. It only shows data that the user has saved in the app.
