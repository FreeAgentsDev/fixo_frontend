import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:fixo_app/features/splash/splash_screen.dart';
import 'package:fixo_app/features/auth/login_screen.dart';
import 'package:fixo_app/features/home/home_screen.dart';
import 'package:fixo_app/features/chat/chat_screen.dart';
import 'package:fixo_app/features/diagnostic/diagnostic_screen.dart';

final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (_, __) => const SplashScreen(),
    ),
    GoRoute(
      path: '/login',
      builder: (_, __) => const LoginScreen(),
    ),
    GoRoute(
      path: '/home',
      builder: (_, __) => const HomeScreen(),
    ),
    GoRoute(
      path: '/chat',
      builder: (_, __) => const ChatScreen(),
    ),
    GoRoute(
      path: '/diagnostic',
      builder: (_, __) => const DiagnosticScreen(),
    ),
  ],
);
