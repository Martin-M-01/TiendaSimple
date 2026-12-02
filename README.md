# TP2 – TiendaSimple

Aplicación web de comercio electrónico desarrollada con React y Vite para el frontend, y Node.js y Express para el backend. La aplicación obtiene el catálogo de productos mediante una API REST.

## Enlaces del proyecto

- **Frontend:** https://tiendasimple.netlify.app/
- **Backend:** https://tiendasimple-backend-pyjs.onrender.com
- **Endpoint de productos:** https://tiendasimple-backend-pyjs.onrender.com/api/productos
- **Repositorio GitHub:** https://github.com/Martin-M-01/TiendaSimple
- **Tablero Kanban en Trello:** https://trello.com/b/ZfAAzrw0/tp2-tiendasimple

## Tecnologías utilizadas

### Frontend
- React
- Vite
- React Router

### Backend
- Node.js
- Express
- CORS

### Herramientas y despliegue
- Git y GitHub
- GitHub Actions
- Docker
- Render
- Netlify
- Trello

## Estructura del proyecto

- `src/`: código fuente del frontend.
- `src/components/`: componentes reutilizables.
- `src/pages/`: páginas de la aplicación.
- `src/data/`: datos utilizados por la vista de detalle.
- `public/`: recursos estáticos e imágenes.
- `backend/`: servidor Express, API REST y Dockerfile.
- `.github/workflows/`: configuración de integración continua.

## Ejecución local

### Requisitos previos
- Node.js
- Docker Desktop (opcional, para ejecutar el backend en contenedor).

### 1. Backend

Abrir una terminal en la carpeta `backend` y ejecutar:

```
npm install
npm run dev
```

El servidor estará disponible en:

http://localhost:3000

Endpoint:

http://localhost:3000/api/productos

### 2. Frontend

Abrir otra terminal en la carpeta raíz del proyecto y ejecutar:

```
npm install
npm run dev
```

Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```
VITE_API_URL=http://localhost:3000
```

La aplicación estará disponible en la dirección local indicada por Vite, normalmente:

http://localhost:5173

### 3. Ejecución del backend con Docker

Desde la carpeta raíz del proyecto:

```
docker build -t tiendasimple-backend ./backend
docker run -d -p 3000:3000 --name tiendasimple-api tiendasimple-backend
```

Para detener y eliminar el contenedor:

```
docker stop tiendasimple-api
docker rm tiendasimple-api
```

## Integración continua

El repositorio cuenta con un workflow de GitHub Actions ubicado en `.github/workflows/docker.yml`.

Se ejecuta automáticamente ante cada push a la rama main y construye la imagen Docker del backend.

## Despliegue

- El frontend está desplegado en Netlify.
- El backend está desplegado en Render mediante Docker.
- Ambos servicios están conectados al repositorio para facilitar las actualizaciones del proyecto.
