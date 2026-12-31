# 1english · web

Web de la academia de inglés 1english (Plaza San José, 1, Gerena, Sevilla).

HTML, CSS y JavaScript, sin dependencias ni compilación.

## Verla en tu ordenador

Abre `index.html` en el navegador, o levanta un servidor en esta carpeta:

```
python3 -m http.server
```

y entra en http://localhost:8000.

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html` | Textos y estructura de todas las secciones |
| `css/estilos.css` | Diseño. Colores, medidas y curvas de movimiento, arriba en `:root` |
| `js/web.js` | Menú, carrusel, formulario, dudas, puntos del 92 % y movimiento |
| `img/` | Logos y fotos |
| `fonts/` | Plus Jakarta Sans 500 y 700 (licencia OFL) |

## Antes de publicarla

- [x] Versión de móvil y tableta (por debajo de 1200 px).
- [ ] Fotos reales: las de `img/*.webp` son de muestra.
- [ ] Datos entre corchetes: matrícula y material (si hay), textos de Theo y Chris.
- [ ] Confirmar el 92 % de aprobados, con el curso y los presentados.
- [ ] Enlace de «Alumnos» a la aplicación (ahora es `#`).
- [ ] Aviso legal, privacidad y cookies.
- [ ] Permiso para usar el logo de Cambridge.
- [ ] Quitar `<meta name="robots" content="noindex">` de `index.html`.

## Al cambiar el CSS o el JS

En `index.html`, cambia el valor de `?v=` del archivo que hayas tocado. Así el navegador descarga la versión nueva en vez de usar la que tiene guardada.

## Loader

`loader/loader-1-rojo.svg` y `loader/loader-1-blanco.svg`: el «1» del logo se monta pieza a pieza y se repite. Está guardado, pero la web todavía no lo usa. Se pone con `<img src="loader/loader-1-rojo.svg" alt="Cargando" width="56">`.

## Zona de alumnos (maqueta)

`alumnos/`: maqueta que se puede tocar, con datos inventados, para tres perfiles: familia o alumno (el mismo; si es mayor de edad, la cuenta es la suya; la cuenta es el correo, y los hermanos con el mismo correo salen juntos), profesores (Theo y Chris, cada uno con sus grupos) y secretaría, que lleva alumnos (con sus datos de facturación), pagos, grupos y avisos pero no toca notas ni listas. Los 16 grupos (K3 a A7) son los del curso 2026/27, con su nivel; profesor, horas y alumnos, inventados. No tiene usuarios ni guarda nada fuera del navegador. No poner aquí datos reales de alumnos: el repositorio es público.
