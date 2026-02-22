import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:fixo_app/core/theme.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(seconds: 2), () {
      if (mounted) context.go('/login');
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFFF0FDFA),
              Color(0xFFF8FAFC),
            ],
          ),
        ),
        child: SafeArea(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const SizedBox(height: 80),
              Text(
                'FIXO',
                style: GoogleFonts.outfit(
                  fontSize: 48,
                  fontWeight: FontWeight.bold,
                  color: FixoColors.primary,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Simply Smart Car Care',
                style: GoogleFonts.outfit(
                  fontSize: 14,
                  color: FixoColors.onSurfaceVariant,
                ),
              ),
              const Spacer(),
              const CircularProgressIndicator(
                color: FixoColors.primary,
                strokeWidth: 2,
              ),
              const SizedBox(height: 48),
            ],
          ),
        ),
      ),
    );
  }
}
