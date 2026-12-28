# Línea del Tiempo Musical

Sin instalación de paquetes ni compilación: HTML, CSS y JavaScript modular.

## 1. Archivos, correr y publicar

    config.js            <- URL de tu Google Sheet
    index.html
    css/styles.css
    js/engine.js         reglas del juego (sin interfaz)
    js/data.js           Sheets, caché, importar/exportar
    js/platforms.js      vista previa, YouTube, Spotify, Apple
    js/app.js            pantallas
    js/qr.js             base para cartas QR (aún no conectada)
    data/canciones.json  catálogo de ejemplo (36)
    data/canciones.csv   el mismo, para importar a Sheets
    apps-script/Code.gs
    sw.js, manifest.webmanifest, icons/
    tests/engine.test.mjs

**Local:** no abras `index.html` con doble clic: los módulos y `fetch()` fallan con `file://`.
En la carpeta ejecuta `python3 -m http.server 8000` (en Windows: `py -m http.server 8000`)
y abre http://localhost:8000. Pruebas (opcional, Node 18+): `node --test tests/*.mjs`.

**Publicar (GitHub Pages, gratis):**
1. En github.com crea un repositorio público.
2. "Add file > Upload files" y sube el contenido de la carpeta (con sus subcarpetas; desde una computadora es más fácil).
3. Settings > Pages > Deploy from a branch > `main` / root.
4. Abre la URL que te da. En el iPhone: Safari > Compartir > Agregar a inicio.

Para actualizar el juego, edita el archivo en GitHub y guarda; se publica solo.
Para actualizar canciones, edita la hoja y toca "Actualizar" en el juego.

## 2. Google Sheets + Apps Script

1. Crea una hoja. Archivo > Importar > `data/canciones.csv` > "Reemplazar hoja actual".
2. Nombra la pestaña exactamente `canciones`.

| Columna | Obligatoria | Ejemplo |
|---|---|---|
| id | sí, única y estable (irá en el QR) | s001 |
| titulo | sí | Africa |
| artista | sí | Toto |
| anio | sí, año del lanzamiento original | 1982 |
| spotify_id | no, 22 caracteres tras `/track/` en el enlace | |
| apple_url | no, enlace `https://music.apple.com/...` | |
| youtube_id | no, 11 caracteres tras `v=` | |
| genero | no | pop |

3. Extensiones > Apps Script, pega `apps-script/Code.gs`, guarda.
4. Implementar > Nueva implementación > Aplicación web. Ejecutar como: **Yo**. Acceso: **Cualquier persona**. Autoriza.
5. Copia la URL que termina en `/exec` a `SHEET_URL` en `config.js`.
6. Si cambias el script: Implementar > Administrar implementaciones > editar > **Versión nueva** (así la URL no cambia).

Respuesta esperada:

    {"canciones":[{"id":"s001","titulo":"Africa","artista":"Toto","anio":"1982",
      "spotify_id":"","apple_url":"","youtube_id":"","genero":"pop"}]}

Cualquiera con la URL puede leer el catálogo: no pongas datos privados en esa pestaña.
Si usaste "Importar JSON", esa copia manda hasta que toques "Actualizar".

## 3. Fuentes de música: límites reales

| Fuente | Llaves | Spoilers | Límite |
|---|---|---|---|
| Vista previa (iTunes Search API) | ninguna | no muestra nada | 30 s; unas 20 búsquedas por minuto; no todas las canciones |
| YouTube | ninguna | título y video visibles | algunos videos bloquean el embed |
| Spotify embed | ninguna | título y portada visibles | canción completa o fragmento según la sesión iniciada |
| Apple Music embed | ninguna | título y portada visibles | completa solo con sesión y suscripción |

- **Vista previa:** Apple la permite para promocionar su tienda, no como entretenimiento. Úsala para probar en
  casa; si vas a publicar o vender el juego, cambia de fuente o consigue permiso.
- **YouTube:** sus reglas no permiten tapar el reproductor. Por eso hay "modo DJ" en lugar de una capa encima.
- **Spotify con control propio:** necesita app registrada, inicio de sesión y Premium; en el nivel personal
  solo admite unos pocos usuarios autorizados.
- **MusicKit:** necesita token de desarrollador (Apple Developer Program, de pago). No está incluido.
- Si la vista previa trae otra versión (remaster, en vivo), el año que cuenta es siempre el de tu hoja.

## 4. Checklist de pruebas

- [ ] La carta en juego no muestra título, artista ni año antes de revelar.
- [ ] La vista previa suena en tu teléfono (probar 10 canciones).
- [ ] Con YouTube/Spotify/Apple aparece el aviso de DJ antes de cargar.
- [ ] Canción sin ID: usa la vista previa y ofrece búsqueda para el DJ.
- [ ] `youtube_id` inexistente o bloqueado: salta a otra fuente.
- [ ] Empate de año: se acepta a ambos lados.
- [ ] Recargar la página conserva la partida.
- [ ] Abrir la URL `/exec` en incógnito muestra JSON (si pide iniciar sesión, el acceso está mal).
- [ ] Error de CORS en consola: casi siempre es acceso mal puesto o URL `/dev` en vez de `/exec`.
- [ ] Sin internet: el catálogo sale de la caché (el audio sí necesita internet).

### Siguientes pasos
1. Llenar `youtube_id` / `spotify_id` de tus favoritas.
2. Fichas de reto: cada jugador ya tiene `tokens` en `engine.js`; falta la interfaz.
3. QR: imprimir un QR `hitster:s001` por carta, cargar la librería `html5-qrcode` y conectar `js/qr.js`
   (cámara requiere HTTPS o localhost). El dorso no debe mostrar la respuesta.
