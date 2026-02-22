import 'package:flutter/material.dart';
import 'package:fixo_app/core/theme.dart';
import 'package:fixo_app/core/router.dart';

class FixoApp extends StatelessWidget {
  const FixoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'FIXO',
      debugShowCheckedModeBanner: false,
      theme: FixoTheme.light,
      routerConfig: appRouter,
    );
  }
}
