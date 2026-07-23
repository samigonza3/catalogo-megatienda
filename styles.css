# Catálogo MegaTienda Virtual Cali

Catálogo web estático, mobile-first, para MegaTienda Virtual Cali.
Sin dependencias ni build. Es HTML, CSS y JS plano.

## Estructura

```
index.html        Página del catálogo
styles.css        Estilos (mobile-first, dark, dorado)
script.js         Filtros por categoría
assets/logo.png   Logo de la marca
assets/img/       Fotos de producto
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `catalogo`.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. Entra a `Settings` y luego a `Pages`.
4. En `Source` elige `Deploy from a branch`.
5. En `Branch` selecciona `main` y la carpeta `/ (root)`. Guarda.
6. En uno o dos minutos queda publicado en:
   `https://TU-USUARIO.github.io/catalogo/`

Si prefieres subirlo por consola:

```bash
git init
git add .
git commit -m "Catálogo MegaTienda Virtual Cali"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/catalogo.git
git push -u origin main
```

## Cambiar el número de WhatsApp

El número está en formato internacional sin signos ni espacios: `573043361091`.
Búscalo con reemplazar todo en `index.html` y cámbialo por el nuevo.

## Agregar o editar productos

Cada producto es un bloque `<article class="card">` dentro de `<section class="grid">`.
Copia uno existente y ajusta la imagen, el nombre, la descripción y el precio.

El atributo `data-cat` define en qué filtro aparece. Los valores actuales son
`bienestar` y `belleza`. Si agregas una categoría nueva, súmale también un botón
en el bloque `<nav class="filters">` con el mismo valor en `data-f`.

El enlace del botón `Pedir` lleva un mensaje prellenado hacia WhatsApp. Mantén el
formato `https://wa.me/573043361091?text=...` con el texto codificado para URL.

## Dominio propio

En `Settings` y luego `Pages`, en `Custom domain`, escribe tu dominio y crea en tu
proveedor de DNS un registro CNAME apuntando a `TU-USUARIO.github.io`.
