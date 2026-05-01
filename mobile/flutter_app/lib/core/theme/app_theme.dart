import "package:flutter/material.dart";

abstract final class AppTheme {
  static const Color background = Color(0xFFF6F5F2);
  static const Color surface = Colors.white;
  static const Color ink = Color(0xFF161616);
  static const Color muted = Color(0xFF667085);
  static const Color moss = Color(0xFF5D7C6F);
  static const Color clay = Color(0xFFE88F72);
  static const Color warning = Color(0xFFB36A3C);
  static const Color positive = Color(0xFF2F6B4F);

  static ThemeData build() {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: moss,
      brightness: Brightness.light,
    ).copyWith(
      primary: moss,
      secondary: clay,
      surface: surface,
      onSurface: ink,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: background,
      appBarTheme: const AppBarTheme(
        backgroundColor: background,
        foregroundColor: ink,
        centerTitle: false,
        elevation: 0,
      ),
      cardTheme: CardTheme(
        elevation: 0,
        color: surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(24),
        ),
        margin: EdgeInsets.zero,
      ),
      textTheme: const TextTheme(
        headlineMedium: TextStyle(
          fontSize: 28,
          fontWeight: FontWeight.w700,
          color: ink,
          letterSpacing: -0.8,
        ),
        titleLarge: TextStyle(
          fontSize: 22,
          fontWeight: FontWeight.w700,
          color: ink,
        ),
        titleMedium: TextStyle(
          fontSize: 17,
          fontWeight: FontWeight.w600,
          color: ink,
        ),
        bodyLarge: TextStyle(
          fontSize: 16,
          height: 1.4,
          color: ink,
        ),
        bodyMedium: TextStyle(
          fontSize: 14,
          height: 1.4,
          color: muted,
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: moss,
          foregroundColor: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: background,
        labelStyle: const TextStyle(color: ink, fontWeight: FontWeight.w500),
        side: BorderSide.none,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      ),
    );
  }
}
