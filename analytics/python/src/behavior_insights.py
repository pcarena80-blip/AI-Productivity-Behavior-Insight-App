from __future__ import annotations

from dataclasses import asdict, dataclass
from math import dist
from statistics import mean
import json


@dataclass(frozen=True)
class DailyBehaviorRecord:
    date: str
    productive_minutes: int
    distracting_minutes: int
    typing_wpm: int
    sleep_hours: float
    focus_sessions: int


def rolling_average(values: list[float], window: int = 3) -> list[float]:
    if window <= 0:
        raise ValueError("window must be positive")

    averages: list[float] = []
    for index in range(len(values)):
        start = max(0, index - window + 1)
        segment = values[start : index + 1]
        averages.append(round(mean(segment), 2))
    return averages


def build_feature_vectors(records: list[DailyBehaviorRecord]) -> list[list[float]]:
    return [
        [
            float(record.productive_minutes),
            float(record.distracting_minutes),
            float(record.typing_wpm),
            float(record.sleep_hours),
            float(record.focus_sessions),
        ]
        for record in records
    ]


def kmeans(points: list[list[float]], k: int = 2, iterations: int = 10) -> list[int]:
    if not points:
        return []

    centroids = points[:k]
    labels = [0] * len(points)

    for _ in range(iterations):
        for index, point in enumerate(points):
            labels[index] = min(
                range(len(centroids)),
                key=lambda centroid_index: dist(point, centroids[centroid_index]),
            )

        new_centroids: list[list[float]] = []
        for centroid_index in range(len(centroids)):
            assigned = [
                point for point, label in zip(points, labels, strict=True) if label == centroid_index
            ]
            if not assigned:
                new_centroids.append(centroids[centroid_index])
                continue

            new_centroids.append(
                [
                    round(mean(column), 2)
                    for column in zip(*assigned, strict=True)
                ]
            )

        centroids = new_centroids

    return labels


def detect_patterns(records: list[DailyBehaviorRecord]) -> list[str]:
    if len(records) < 3:
        return ["Collect at least three days of data before showing pattern insights."]

    productive_trend = rolling_average([record.productive_minutes for record in records])
    distracting_trend = rolling_average([record.distracting_minutes for record in records])
    sleep_trend = rolling_average([record.sleep_hours for record in records])

    patterns: list[str] = []

    if productive_trend[-1] > productive_trend[0] + 20:
        patterns.append("Productive minutes are trending upward across the current window.")

    if distracting_trend[-1] > distracting_trend[0] + 15:
        patterns.append("Distraction time is increasing and should be reviewed by time of day.")

    if sleep_trend[-1] < 6.5:
        patterns.append("Recent sleep duration is below the recommended range for many adults.")

    if not patterns:
        patterns.append("No major behavior shifts detected in the current period.")

    return patterns


def generate_recommendations(records: list[DailyBehaviorRecord]) -> list[str]:
    if not records:
        return ["No recommendation available because no data has been collected."]

    latest = records[-1]
    recommendations: list[str] = []

    if latest.focus_sessions < 3:
        recommendations.append("Plan one additional 25-minute focus block before 3 PM.")

    if latest.sleep_hours < 6.5 and latest.distracting_minutes > 90:
        recommendations.append(
            "Use a lighter task list after short-sleep nights and mute entertainment apps."
        )

    if latest.typing_wpm < 45 and latest.productive_minutes > 240:
        recommendations.append(
            "Your work duration is high but typing pace is lower than usual; add short breaks to reduce fatigue."
        )

    if latest.productive_minutes < 180:
        recommendations.append("Protect a single uninterrupted morning work block tomorrow.")

    if not recommendations:
        recommendations.append("Maintain the current schedule and reassess after one more week of data.")

    return recommendations


def summarize_clusters(
    records: list[DailyBehaviorRecord], labels: list[int]
) -> list[dict[str, object]]:
    clusters: dict[int, list[DailyBehaviorRecord]] = {}
    for record, label in zip(records, labels, strict=True):
        clusters.setdefault(label, []).append(record)

    summaries: list[dict[str, object]] = []
    for label, items in sorted(clusters.items()):
        summaries.append(
            {
                "cluster": label,
                "dates": [item.date for item in items],
                "avg_productive_minutes": round(mean(item.productive_minutes for item in items), 2),
                "avg_distracting_minutes": round(mean(item.distracting_minutes for item in items), 2),
                "avg_sleep_hours": round(mean(item.sleep_hours for item in items), 2),
            }
        )
    return summaries


def run_analysis(records: list[DailyBehaviorRecord]) -> dict[str, object]:
    features = build_feature_vectors(records)
    labels = kmeans(features, k=min(2, len(features)))

    return {
        "patterns": detect_patterns(records),
        "clusters": summarize_clusters(records, labels),
        "recommendations": generate_recommendations(records),
        "days": [asdict(record) for record in records],
    }


if __name__ == "__main__":
    sample_records = [
        DailyBehaviorRecord("2026-03-16", 260, 88, 53, 7.4, 4),
        DailyBehaviorRecord("2026-03-17", 210, 118, 49, 6.2, 2),
        DailyBehaviorRecord("2026-03-18", 302, 74, 56, 7.8, 5),
        DailyBehaviorRecord("2026-03-19", 174, 126, 44, 5.9, 2),
        DailyBehaviorRecord("2026-03-20", 291, 82, 54, 7.1, 4),
    ]

    result = run_analysis(sample_records)
    print(json.dumps(result, indent=2))
