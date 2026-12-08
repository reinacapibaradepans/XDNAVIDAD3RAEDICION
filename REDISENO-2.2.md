# CENDIIWISH 2.2 — Arcade y radio comunitaria
- Los tres juegos se montan en la página Arcade. Para iniciar el temporizador de la adivinanza aún se pulsa Jugar con el equipo. Las flechas se aplican al tablero enfocado.
- Fotos con encuadre completo y centrado, telón ampliado y desenfoque progresivo de 24 a 0 px durante 16 s. Si el archivo original ya fue recortado, debe sustituirse en Administración.
- Nuevas imágenes transparentes de Santa y detective, Arcade gamer y nieve animada.
- La playlist comunitaria acepta enlaces individuales de YouTube de participantes con pasaporte, hasta 80 pistas, sin duplicados. Se guarda mediante la API existente y se actualiza cada 16 s en pestañas visibles. Requiere DATABASE_URL y SESSION_SECRET configurados en Vercel. No sincroniza el segundo exacto de reproducción entre dispositivos.
- Se intenta reproducir música ambiental al cargar, con reintento al primer gesto si el navegador bloquea autoplay. YouTube requiere abrir el reproductor y cargar el video; algunos videos impiden la reproducción incrustada.
- No se modifica el resto de actividades ni el esquema de base de datos.
- Pruebas unitarias y sintaxis JSX comprobadas; compilación Vite y prueba visual pendientes por dependencias no instaladas en el entorno.
