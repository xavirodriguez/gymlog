# Exercises Offline

Aplicación offline-first para registrar entrenamientos, crear rutinas y consultar el catálogo de ejercicios. Los datos se guardan localmente en IndexedDB y no requiere claves externas.

## Dataset y medios locales

El catálogo inicial y sus medios locales provienen de [`hasaneyldrm/exercises-dataset`](https://github.com/hasaneyldrm/exercises-dataset). Las 1 324 imágenes (`.jpg`) y 1 324 animaciones (`.gif`) se incluyen en `public/exercises/` con rutas relativas (`exercises/images/...` y `exercises/videos/...`) para que funcionen sin conexión tanto en navegador (PWA/Service Worker) como empaquetadas en un APK con Capacitor. Se utilizan conforme a la licencia de uso libre para fines no comerciales indicada por el dataset; cualquier distribución comercial requiere revisar y respetar sus condiciones.

Para regenerar o comprobar la copia local:

```bash
pnpm sync:media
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
