# Mi fitness

App de entrenos, dieta y progreso para el móvil. Funciona sin conexión, sin cuentas y sin servidores: los datos se guardan solo en el móvil de quien la usa.

**No subas aquí tus datos.** El archivo con tu rutina, dieta e historial se carga desde la propia app.

## Publicarla con GitHub Pages

1. Crea un repositorio **público** y sube todos estos archivos a la raíz.
2. Entra en **Settings → Pages**. En **Branch** elige `main` y `/ (root)`, y pulsa **Save**.
3. Espera unos minutos. La dirección será `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Instalarla

- **Android (Chrome):** menú de tres puntos → Añadir a pantalla de inicio → Instalar.
- **iPhone (Safari):** Compartir → Añadir a pantalla de inicio. Ábrela desde el icono y carga los datos ahí.

## Colores

Cada gym puede tener los suyos: **Ajustes → Mis gyms → Editar → Colores de la app**. Se definen en `TEMAS` (`app.js`) y en `estilo.css`.

## Cambiar algo

No hay nada que compilar. `app.js` es la app, `tecnica.js` los consejos de cada ejercicio, `ejercicios.js` sus animaciones, `anim.js` quien las dibuja, `estilo.css` el aspecto y `sw.js` lo que la hace funcionar sin conexión.
Después de cualquier cambio, sube el número de `VERSION` en `sw.js`; si no, los móviles seguirán con la versión anterior. El cambio se ve la segunda vez que se abre la app.

Las fuentes Oswald e Inter tienen licencia libre (ver `LICENCIA-FUENTES.txt`).
