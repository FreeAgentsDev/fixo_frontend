# FIXO — El Uber del Mantenimiento Vehicular

Tu mecánico digital 24/7 · Simply Smart Car Care

Este repositorio contiene:

- **Landing page** (Next.js + Tailwind): sitio de presentación e inversión.
- **MVP en Flutter** (`fixo_app`): app móvil con flujo básico (splash, login, home, chat mecánico, diagnóstico multimedia).

---

## Landing page

```bash
cd landing
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Contenido

- Hero con valor proposición y CTAs
- El problema (15M colombianos, $2.5M/año perdidos)
- La solución FIXO (IA predictiva, chat 24/7, diagnóstico foto/audio, talleres, ahorro 40%)
- Mercado (tabla LatAm, $8B TAM)
- Producto y tecnología (FallasPredictor, Doctor Digital, simulador)
- CTA contacto (Email + WhatsApp)
- Footer

---

## MVP Flutter (fixo_app)

Requisito: [Flutter SDK](https://flutter.dev/docs/get-started/install) instalado.

```bash
cd fixo_app
flutter pub get
flutter run
```

### Estructura

- `lib/main.dart` — Punto de entrada
- `lib/app.dart` — MaterialApp + tema + GoRouter
- `lib/core/theme.dart` — Colores y tema FIXO
- `lib/core/router.dart` — Rutas: `/`, `/login`, `/home`, `/chat`, `/diagnostic`
- `lib/features/splash/` — Splash → redirige a login
- `lib/features/auth/` — Login (UI; sin backend)
- `lib/features/home/` — Home con tarjetas: Chat, Diagnóstico, Predicción, Talleres
- `lib/features/chat/` — Chat mecánico (respuesta mock)
- `lib/features/diagnostic/` — Pantalla diagnóstico por foto/audio (placeholders)

### Próximos pasos sugeridos

- Conectar login a backend (auth real)
- Integrar IA/API para chat y diagnóstico
- Pantallas de predicción de fallas y listado de talleres
- Persistencia (shared_preferences o backend)

---

## Contacto

- Email: victormanuelgutierrezmarin@gmail.com  
- WhatsApp: +57 300 436 3728  
- Manizales, Colombia  

**FIXO — Simply Smart Car Care · ¿Estás dentro? 🦄**
