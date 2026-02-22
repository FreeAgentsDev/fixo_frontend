import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:fixo_app/core/theme.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(
          'FIXO',
          style: GoogleFonts.outfit(
            fontWeight: FontWeight.bold,
            color: FixoColors.primary,
          ),
        ),
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          Text(
            'Hola 👋',
            style: GoogleFonts.outfit(
              fontSize: 24,
              fontWeight: FontWeight.w600,
              color: FixoColors.onBackground,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            '¿En qué te ayudamos hoy?',
            style: GoogleFonts.outfit(
              fontSize: 16,
              color: FixoColors.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 32),
          _ActionCard(
            icon: Icons.chat_bubble_outline,
            title: 'Chat mecánico',
            subtitle: 'Describe el síntoma y obtén un diagnóstico orientativo',
            onTap: () => context.push('/chat'),
          ),
          const SizedBox(height: 16),
          _ActionCard(
            icon: Icons.camera_alt_outlined,
            title: 'Diagnóstico por foto/audio',
            subtitle: 'Sube una foto o grabación para análisis',
            onTap: () => context.push('/diagnostic'),
          ),
          const SizedBox(height: 16),
          _ActionCard(
            icon: Icons.analytics_outlined,
            title: 'Predicción de fallas',
            subtitle: 'IA que anticipa averías 6-12 meses (próximamente)',
            onTap: () {},
          ),
          const SizedBox(height: 16),
          _ActionCard(
            icon: Icons.build_circle_outlined,
            title: 'Talleres certificados',
            subtitle: 'Encuentra y agenda con talleres verificados (próximamente)',
            onTap: () {},
          ),
        ],
      ),
    );
  }
}

class _ActionCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _ActionCard({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: FixoColors.surface,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.grey.shade200),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.04),
                blurRadius: 8,
                offset: const Offset(0, 2),
              ),
            ],
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: FixoColors.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(icon, color: FixoColors.primary, size: 28),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: GoogleFonts.outfit(
                        fontSize: 16,
                        fontWeight: FontWeight.w600,
                        color: FixoColors.onBackground,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      subtitle,
                      style: GoogleFonts.outfit(
                        fontSize: 13,
                        color: FixoColors.onSurfaceVariant,
                      ),
                    ),
                  ],
                ),
              ),
              Icon(Icons.chevron_right, color: FixoColors.onSurfaceVariant),
            ],
          ),
        ),
      ),
    );
  }
}
