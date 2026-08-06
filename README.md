# Catálogo y Comunidad — MegaTienda Virtual Cali

Sitio estático, mobile-first, sin dependencias ni build. HTML, CSS y JS plano.

## Estructura

```
index.html        Catálogo de productos (con detalle expandible por producto)
comunidad.html    Landing de la comunidad de vendedores y proveedores
styles.css        Estilos compartidos (dark, dorado, Montserrat)
script.js         Filtros del catálogo y modal de detalle
assets/logo.png   Logo de la marca
assets/img/       Fotos de producto
```

## Publicar en GitHub Pages

Sube todos los archivos a la raíz del repositorio. Luego entra a Settings, Pages,
en Source elige Deploy from a branch, Branch `main`, carpeta `/ (root)`, y guarda.
En uno o dos minutos queda en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Actualizar: edita los archivos, luego `git add .`, `git commit -m "cambios"`, `git push`.

## Detalle de producto (catálogo)

Cada producto abre un modal al tocarlo, con: Para quién se recomienda, Modo de uso
y Recomendaciones. El contenido vive en el objeto `window.PRODUCTS` dentro de
`index.html`. Para editar un texto, busca el id del producto (p1 a p10) y cambia
los campos `para`, `modo` o `reco`.

## Formulario de la comunidad

`comunidad.html` tiene un formulario que envía los registros por correo usando
FormSubmit, sin backend. Van al correo `samigonza3@gmail.com`.

Importante: el primer registro que llegue dispara un correo de activación de
FormSubmit a esa cuenta. Hay que confirmarlo una sola vez para que empiecen a
llegar los demás. El envío funciona en el dominio publicado (GitHub Pages), no
siempre en una vista previa local.

Para cambiar el correo, busca `samigonza3@gmail.com` en `comunidad.html`.

## Cambiar el número de WhatsApp

El número está como `573043361091` (formato internacional sin signos). Búscalo y
reemplázalo en `index.html` y en `comunidad.html`.

## Precio de la comunidad

El valor `$49.900/mes` está en `comunidad.html`, en el bloque `.cm-price`.
