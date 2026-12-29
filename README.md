# Hitster casero

Este es mi juego de música para jugar con amigos y familia. Está inspirado en Hitster: suena una canción y tienes que acomodarla en tu línea del tiempo, antes o después de las que ya tienes. El primero que junta 10 cartas gana.

Se juega aquí: https://pilototonatiuh-aguirre.github.io/Hitster/

No hay que instalar nada, solo se necesita internet. Por ahora se juega en un solo celular o computadora que se va pasando por turnos.

## Cómo se juega

1. Pon los nombres de los jugadores y dale a "Empezar partida".
2. En tu turno, dale play y escucha.
3. Di en voz alta la canción y el artista (si te la sabes).
4. Escoge en qué hueco de tu línea del tiempo va.
5. Antes de revelar, alguien más puede retarte.
6. Si le atinaste, te quedas la carta.

Lo de las fichas:

- Todos empiezan con 2 y se pueden juntar hasta 5.
- Si dijiste bien canción y artista, ganas una. Al revelar, el juego pregunta y nosotros contestamos sí o no.
- Retar cuesta una. Si tú fallaste y el que retó le atinó, se lleva la carta.
- Cambiar de canción cuesta una. Si lo que falló fue el audio, el cambio es gratis.
- Si dos canciones son del mismo año, vale de cualquier lado.

## La música

Lo normal es usar la "Vista previa 30 s", que no enseña el título ni la portada. También se puede escoger YouTube, Spotify o Apple Music, pero esos sí muestran la respuesta, así que alguien que no esté jugando ese turno tiene que poner la canción.

## Cómo agregar canciones

Las canciones están en una hoja de Google, en la pestaña `canciones`. Cada fila es una canción:

| Columna | Qué va |
|---|---|
| id | un código que no se repita, por ejemplo s382 |
| titulo | nombre de la canción |
| artista | quién la canta |
| anio | año en que salió |
| genero, apple_url, spotify_id, youtube_id | opcionales |

Agrego las filas, abro el juego y le doy "Actualizar" en la parte de Catálogo.

Para llenar solos el género y el link de Apple: en la hoja voy a Extensiones > Apps Script y ejecuto `rellenar`. Si quedan vacías, lo vuelvo a correr más tarde.

## Si quiero cambiar el juego

Todo está en `index.html`. Lo subo a GitHub (Add file > Upload files > Commit changes) y en unos 10 minutos se ve el cambio. Si sigue igual, recargo con Ctrl + F5.

El link de la hoja está dentro de ese archivo, donde dice `SHEET_URL`.

## Pendientes

- Revisar por qué en el celular no suenan las canciones.
- Revisar que los años estén bien.
- Cartas con código QR para jugar en la mesa.
- A lo mejor, que cada quien juegue desde su celular.

## Ojo

Es un proyecto personal para jugar en casa. Las vistas previas son de Apple y están pensadas para promocionar su tienda, así que esto no es para venderse.
