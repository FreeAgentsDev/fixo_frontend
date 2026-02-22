import 'package:flutter/material.dart';

class FixoColors {
  static const Color primary = Color(0xFF0F766E);
  static const Color primaryDark = Color(0xFF0D9488);
  static const Color primaryLight = Color(0xFF14B8A6);
  static const Color accent = Color(0xFFF59E0B);
  static const Color background = Color(0xFFF8FAFC);
  static const Color surface = Color(0xFFFFFFFF);
  static const Color onPrimary = Color(0xFFFFFFFF);
  static const Color onBackground = Color(0xFF0F172A);
  static const Color onSurfaceVariant = Color(0xFF64748B);
}

class FixoTheme {
  static ThemeData get light {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: FixoColors.primary,
        primary: FixoColors.primary,
        secondary: FixoColors.accent,
        surface: FixoColors.surface,
        background: FixoColors.background,
        onPrimary: FixoColors.onPrimary,
        onSurface: FixoColors.onBackground,
        onSurfaceVariant: FixoColors.onSurfaceVariant,
        brightness: Brightness.light,
      ),
      appBarTheme: const AppBarTheme(
        centerTitle: true,
        elevation: 0,
        backgroundColor: FixoColors.surface,
        foregroundColor: FixoColors.onBackground,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: FixoColors.primary,
          foregroundColor: FixoColors.onPrimary,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: FixoColors.surface,
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      ),
    );
  }
}
