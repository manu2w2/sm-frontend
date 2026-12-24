# SMMUN 2027 - Our Spark

[🌐 smmun.com](https://smmun.com)

Página web oficial del Modelo de Naciones Unidas del Sureste Mexicano para la edición 2027, desarrollado con SvelteKit.

## Plataforma

Este repositorio contiene únicamente el frontend estático.

La infraestructura, backend, CI/CD y servicios en la nube se administran en [`brunoanc/smmun-gcp`](https://github.com/brunoanc/smmun-gcp).

## Desarrollo

Requiere Node.js `^20.19.0` o `>=22.12.0`.

```bash
npm ci
npm run dev
```

Antes de publicar cambios:

```bash
npm run check
npm run build
```

Para revisar la compilación:

```bash
npm run preview
```

## Estructura

```text
src/
├── lib/
│   ├── components/
│   ├── data/
│   ├── registration/
│   └── styles/
└── routes/

static/
└── assets/
    ├── fonts/
    ├── img/
    └── pdf/
```

## Configuración

La configuración general de la edición se encuentra en:

* `src/lib/data/registro.ts`: edición, contactos y requisitos de registro.
* `src/lib/data/comites.ts`: comités, tópicos, horarios y recursos.

## Formularios de registro

Los formularios de delegaciones y faculty se encuentran en `src/routes/registro/`.

El registro está cerrado por defecto. Para habilitarlo, define las siguientes variables de entorno antes de ejecutar `npm run dev` o `npm run build`.

* `VITE_ENABLE_REGISTRATION=true`
* `VITE_DELEGATION_API_URL` con la URL de la API de delegaciones.
* `VITE_FACULTY_API_URL` con la URL de la API de faculty.

Cada API controla la apertura de su convocatoria. El backend proporciona los precios, las instrucciones de pago y las delegaciones disponibles.

Para cerrar ambos formularios, usa `VITE_ENABLE_REGISTRATION=false`. Conserva las dos URL para que se pueda consultar el estado de los envíos pendientes.
