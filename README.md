# La Ronda

El contador oficial de lo que bebe la cuadrilla: bebidas, fichajes en bares, discotecas y restaurantes, estadísticas, ranking, álbum de cromos, casino, Pruebas del Delito y El Burdel.

- Web/app: https://drak234.github.io/LaRonda/
- Se instala en el móvil desde el navegador: "Añadir a pantalla de inicio" (iPhone) o "Instalar app" (Android).
- Datos: Firebase Firestore (`config.js`). Reglas de la base de datos en `firestore.rules`.

## Cómo está organizada

- `index.html`: el armazón. `css/app.css`: el diseño. `js/app.js`: la lógica.
- `fonts/` y `vendor/`: letras y librerías propias, para no depender de nadie y funcionar sin cobertura.
- `sw.js`: guarda la app en el móvil. `cartas/`: ilustraciones y sobres del Álbum.
- Tras cambiar algo de la app, ejecuta `node scripts/version.mjs` antes del commit: así los móviles saben que hay versión nueva.
