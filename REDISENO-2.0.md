# CENDIIWISH 2.0 — prototipo integrado

Se conserva el servidor, API, configuración Vercel y lógica de módulos originales. Se añaden siete imágenes suministradas, una portada y un menú de navegación por cristales. Las actividades ahora se abren individualmente mediante rutas hash. El modo móvil utiliza dos columnas. No se modificó la autenticación, la playlist, la base de datos ni los mecanismos de puntuación. No se añadieron recompensas nuevas.

Pruebas: npm test (10/10). La instalación de dependencias y la compilación no pudieron completarse en el entorno de entrega; verificar `npm ci && npm run build` antes de publicar. Las pruebas de navegador originales pueden requerir adaptación porque estaban diseñadas para la página anterior. Probar en un despliegue de vista previa, conservando las variables de entorno del proyecto original. No borrar el proyecto en producción.
