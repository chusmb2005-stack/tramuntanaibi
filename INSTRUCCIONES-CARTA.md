# Carta editable desde Google Sheets

## Cómo está montado
- La hoja «Carta y horario Café Tramuntana» (dos pestañas: Carta y Horario) está en el Drive de Chus:
  https://docs.google.com/spreadsheets/d/1j95VYi6wmIEYJ1HAUu96MOBv_wDKIOze5eoJGfa4j44/edit
- Está compartida como «cualquiera con el enlace puede ver» (la web la necesita así para leerla).
  Solo edita quien tenga permiso de editor.
- Su enlace está ya en `carta-datos.js` (`SHEET_CSV_URL`).
- **Falta**: compartir la hoja como editor con el dueño (Compartir > su correo).

## Uso diario (para el dueño)
### Pestaña «Carta»
Cada fila es un producto. Columnas:

| Columna | Qué poner |
|---|---|
| Categoria | Cafés & Desayunos, Tapas & Picoteo… (una nueva = una tarjeta nueva) |
| Apartado | Subgrupo dentro de la categoría (Cafés, Desayunos…) |
| Producto | Nombre |
| Precio | `2,50` (el € se añade solo) |
| Descripcion | Opcional |
| Estrella | `SI` para destacarlo |
| Disponible | `NO` para ocultarlo sin borrarlo (agotado) |
| Alergenos | Se eligen del desplegable, o se escriben separados por comas: `Gluten, Huevos` |

### Alérgenos
- Los 14 oficiales: Gluten, Crustáceos, Huevos, Pescado, Cacahuetes, Soja, Lácteos, Frutos secos, Apio, Mostaza, Sésamo, Sulfitos, Altramuces, Moluscos.
- **Casilla vacía** = no se sabe: la web pone «pregunta al personal». Solo si se ha comprobado que no lleva ninguno, escribir `Ninguno`.
- Los actuales están deducidos de las descripciones (22/12/2026), **no confirmados**. El dueño debe revisarlos uno a uno, con las etiquetas de sus proveedores (salsas, pan, embutidos, licores).
- Cuando estén todos revisados: en `carta.html`, cambiar `ALERGENOS_CONFIRMADOS=false` por `true` para quitar el aviso de provisionales.


- **Cambiar precio**: editar la celda. **Añadir**: nueva fila con una categoría/apartado existente.
- El orden de la carta es el de la hoja.
- Los cambios tardan unos minutos en verse (Google refresca la publicación).
- No cambiar los títulos de la fila 1.
- Una categoría nueva sale sin foto ni subtítulo hasta que se añada `img/cat-<nombre>.jpg`.

## Si falla
Si la hoja no responde, la web enseña la última carta que cargó ese móvil o, si no hay, la de ejemplo de `carta.html`.


## Pestaña «Horario»
Una fila por día (Lunes a Domingo) y dos turnos:

| Dia | Turno 1 | Turno 2 |
|---|---|---|
| Lunes | 08:30-14:00 | 16:30-22:00 |
| Domingo | Cerrado | |

- Formato del turno: `08:30-14:00`. Las `00:00` del cierre son medianoche.
- Sin turno de tarde: dejar Turno 2 vacío. Día cerrado: escribir `Cerrado` en Turno 1.
- No cambiar los nombres de los días ni la fila 1.
- **Avisos**: en la fila «Aviso», escribir el mensaje en Turno 1 (p. ej. «Cerrado el 24 de diciembre»). Sale en un recuadro amarillo junto al «Abierto ahora» de la portada y encima del horario. Para quitarlo, borrar el texto. Se pueden añadir más filas «Aviso».
- **Cierres con fecha**: en una fila «Cierre», la fecha en Turno 1 (`25/12/2026`) y el motivo en Turno 2 (`Navidad`). Ese día la web pone «Cerrado hoy (Navidad)» y dice cuándo se vuelve a abrir. Para varios días, `10/08/2027-20/08/2027`. Sin año (`25/12`) se repite todos los años. Se pueden añadir más filas «Cierre»; la casilla de la fecha debe tener formato de texto sin formato (copiar una fila «Cierre» ya lo lleva).
- El horario cambia el listado, el «Abierto ahora» y los avisos. Si la hoja falla o está incompleta (faltan días), la web usa el horario habitual guardado en `index.html`.
- Limitación: el horario que ve Google en su ficha (datos estructurados de `index.html`) es fijo; si el horario cambia de forma permanente hay que actualizarlo también ahí.
