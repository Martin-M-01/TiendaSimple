# Imagen base de Node.js
FROM node:22-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de producción
RUN npm ci --omit=dev

# Copiar el código del backend
COPY server.js .

# Puerto utilizado por el servidor
EXPOSE 3000

# Iniciar el backend
CMD ["npm", "start"]
