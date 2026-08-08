# Exercises Offline

Aplicación offline-first para registrar entrenamientos, crear rutinas y consultar el catálogo de ejercicios. Los datos se guardan localmente en IndexedDB y no requiere claves externas.

## Dataset y medios

El catálogo inicial y sus medios locales provienen de [`hasaneyldrm/exercises-dataset`](https://github.com/hasaneyldrm/exercises-dataset). Las imágenes y GIFs se incluyen en `public/exercises/` para que el catálogo funcione sin conexión. Se utilizan conforme a la licencia de uso libre para fines no comerciales indicada por el dataset; cualquier distribución comercial requiere revisar y respetar sus condiciones.

Para regenerar la copia local desde cero:

```bash
node scripts/download-exercise-media.mjs
```

El script descarga las rutas declaradas por el dataset y actualiza el catálogo para usar `/exercises/...`.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Verificación

```bash
pnpm lint
pnpm build
```

