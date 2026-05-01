export const store = {
  dashboards: {
    "demo-user": {
      userId: "demo-user",
      date: "2026-03-22",
      totals: {
        screenMinutes: 478,
        productiveMinutes: 289,
        distractingMinutes: 96,
        neutralMinutes: 93,
        typingWpm: 52,
        sleepHours: 7.2,
        focusSessionsCompleted: 4
      },
      topApps: [
        { name: "VS Code", category: "Work", productive: true, minutes: 162 },
        { name: "Slack", category: "Communication", productive: true, minutes: 74 },
        { name: "YouTube", category: "Entertainment", productive: false, minutes: 41 },
        { name: "Chrome", category: "Research", productive: true, minutes: 101 }
      ]
    }
  },
  insights: {
    "demo-user": {
      weekStart: "2026-03-16",
      clusters: [
        {
          label: "Deep Work Days",
          traits: ["3+ focus sessions", "Sleep above 7h", "Low distraction after lunch"]
        },
        {
          label: "Fragmented Days",
          traits: ["High messaging time", "Short focus blocks", "Higher distraction after 3 PM"]
        }
      ],
      insights: [
        {
          title: "Late-day drift",
          detail: "Distraction minutes rise by 28% after 3 PM on low-sleep days.",
          severity: "warning"
        },
        {
          title: "Reliable morning block",
          detail: "Your highest productive ratio appears between 9 AM and noon.",
          severity: "positive"
        }
      ],
      recommendations: [
        "Schedule one 50-minute deep-work session before your first meeting.",
        "Use a shorter 25-minute focus block after 3 PM to reduce drift."
      ]
    }
  },
  usageEvents: [],
  focusSessions: [],
  sleepEntries: []
};
