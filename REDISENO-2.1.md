# CENDIIWISH 2.1 · Interfaz principal

Cambios: nueva portada con la ilustración de Papá Noel suministrada por la usuaria, fondo blanco exterior eliminado, personajes adicionales del proyecto, partículas de nieve y estrellas, aurora, cometas, título dorado, navegación radial SVG con siete cristales, facetas y estrella central. Las siete ilustraciones originales siguen en public/assets/crystals; los encuadres panorámicos se encuentran en wide. Se conservan las rutas, juegos y API existentes. El menú móvil usa una cuadrícula de dos columnas para garantizar legibilidad. La preferencia de movimiento reducido sigue disponible.

Pruebas: npm test: 10/10. La compilación de Vite requiere instalar dependencias (npm ci); no se pudo ejecutar en este entorno porque no están instaladas. No se ha comprobado el despliegue real. No se ha modificado la lógica de autenticación, votos, juegos, datos ni música. El recorte individual de los siete personajes para que sobresalgan del cristal no está incluido; se mejoró el encuadre con fondos extendidos y se conservó el arte original.

Para publicar, extraer el ZIP y usar el mismo proceso de despliegue de Vercel, con las variables de entorno existentes. Recomendado: probar en un despliegue de vista previa primero.
