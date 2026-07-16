# Étape 1 : Build de l'application React
FROM node:22-alpine AS build
WORKDIR /app

ARG BASE_PATH=/
ENV BASE_PATH=${BASE_PATH}

COPY package*.json ./
RUN npm install --include=dev
COPY . .
RUN npm run build

# Étape 2 : Serveur Web Nginx pour servir les fichiers
FROM nginx:alpine
RUN apk add --no-cache wget
# Copie des fichiers buildés (dist) vers le dossier Nginx
COPY --from=build /app/dist /usr/share/nginx/html
# Copie de la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]  