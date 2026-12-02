# Product Explorer – Proyecto Final

**Curso:** React JS & React Native

## Descripción

Product Explorer es una aplicación que permite consultar un catálogo de productos utilizando una API externa.

El proyecto cuenta con dos versiones:

- **React JS:** aplicación web.
- **React Native:** adaptación móvil de la aplicación.

## Tecnologías utilizadas

- React JS
- React Native
- Expo
- JavaScript
- Axios
- Vite
- DummyJSON API

## Organización del proyecto

```text
proyecto-react/
│
├── react-js/
│   └── proyecto/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── index.html
│
├── react-native/
│   └── proyecto-mobile/
│       ├── components/
│       ├── App.js
│       ├── package.json
│       └── index.js
│
├── README.md
└── informe.pdf
```

## Funcionalidades

### React JS

- Listado de productos.
- Búsqueda de productos.
- Filtrado por categoría.
- Ordenamiento de productos.
- Visualización de detalles.
- Gestión de favoritos.

### React Native

- Listado de productos con imágenes y precios.
- Búsqueda de productos.
- Visualización de detalles.
- Gestión de favoritos.

## API utilizada

Se utiliza [DummyJSON](https://dummyjson.com/) para obtener los datos de los productos.

Principales endpoints:

- `GET /products`: obtiene el listado de productos.
- `GET /products/search?q={texto}`: busca productos.
- `GET /products/categories`: obtiene las categorías disponibles para el filtro web.

## Instalación y ejecución

### React JS

1. Abrir una terminal dentro de `react-js/proyecto`.
2. Instalar las dependencias:

```bash
npm install
```

3. Ejecutar la aplicación:

```bash
npm run dev
```

4. Abrir en el navegador la dirección local indicada por Vite.

### React Native

1. Abrir una terminal dentro de `react-native/proyecto-mobile`.
2. Instalar las dependencias:

```bash
npm install
```

3. Iniciar Expo:

```bash
npm start
```

También se puede iniciar la versión web mediante:

```bash
npm run web
```

## Capturas de pantalla

### Aplicación web – React JS

**Catálogo de productos**

![React JS - Inicio](capturas/web-inicio.png)

**Detalle de producto**

![React JS - Detalle](capturas/web-detalle.png)

### Aplicación móvil – React Native

**Catálogo de productos**

![React Native - Inicio](capturas/mobile-inicio.png)

**Detalle de producto**

![React Native - Detalle](capturas/mobile-detalle.png)

## Informe

El informe explicativo del proyecto se encuentra en el archivo `informe_proyecto.pdf`.

## Autor

**Alberto Blanco**

Proyecto realizado como trabajo final del curso React JS & React Native.