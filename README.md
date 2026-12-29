# Exercises Offline

Aplicación offline-first para registrar entrenamientos, crear rutinas y consultar el catálogo de ejercicios. Los datos se guardan localmente en IndexedDB y no requiere claves externas.

## Dataset y medios locales

El catálogo inicial y sus medios locales provienen de [`hasaneyldrm/exercises-dataset`](https://github.com/hasaneyldrm/exercises-dataset). Las 1 324 miniaturas estáticas y 1 324 animaciones se almacenan en `public/exercises/` en formato **WebP con transparencia real (288×288)** —generadas a partir de los `.jpg`/`.gif` originales mediante eliminación de fondo blanco exterior, recorte uniforme y reescalado Lanczos— para integrarse de forma limpia sobre el tema oscuro y funcionar 100% sin conexión. Se utilizan conforme a la licencia de uso libre para fines no comerciales indicada por el dataset; cualquier distribución comercial requiere revisar y respetar sus condiciones.

Para regenerar, optimizar o comprobar la copia local:

```bash
pnpm sync:media
pnpm optimize:media
pnpm verify:media
```

## Desarrollo local y verificación

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm verify:media -- --check-dist
```

## Empaquetado Android (APK offline con Capacitor)

La configuración de Vite usa `base: './'` y Capacitor (`capacitor.config.ts`) apunta a `dist/`. Para sincronizar los assets locales y compilar el APK:

```bash
pnpm android:sync
cd android && ./gradlew assembleDebug
```

Requiere espacio libre suficiente en disco (~1 GB recomendado para copiar los 139 MB de assets, descargar el wrapper de Gradle y generar el APK).
