# Práctica Final DevOps CI/CD con GitHub Actions

**Autor:** Carlos Eliezer Font de Jesús

## Descripción

Este proyecto consiste en una aplicación web Hola Mundo desarrollada con Node.js y Express, implementando un pipeline de integración y despliegue continuo (CI/CD) mediante GitHub Actions.

El proceso permite automatizar la instalación de dependencias, la ejecución de pruebas, la construcción y publicación de una imagen Docker y el despliegue de la aplicación en producción.

## Tecnologías utilizadas

- Node.js
- Express
- Jest
- Supertest
- Git y GitHub
- GitHub Actions
- Docker
- Docker Hub
- Render

## Flujo CI/CD

Cada vez que se realiza un push a la rama main, GitHub Actions ejecuta automáticamente las siguientes actividades:

1. Descarga el código del repositorio.
2. Configura el entorno de Node.js.
3. Instala las dependencias.
4. Ejecuta las pruebas automatizadas.
5. Inicia sesión en Docker Hub.
6. Construye la imagen Docker.
7. Publica la imagen en Docker Hub.
8. Activa el despliegue en Render.

Si las pruebas fallan, el proceso se detiene antes de publicar y desplegar la aplicación.

## Enlaces del proyecto

- **GitHub:** https://github.com/EliezerFont/PracticaFinalDevOps
- **Docker Hub:** https://hub.docker.com/r/eliezerfont/practica-final-devops
- **Render:** https://practica-final-devops-lfhz.onrender.com

## Evidencias

### 1. Pruebas automatizadas

### 2. Contenedor Docker en ejecución

### 3. Ejecución exitosa de GitHub Actions

### 4. Imagen publicada en Docker Hub

### 5. Aplicación desplegada en Render

## Conclusión

Mediante esta práctica se implementó un flujo CI/CD que permite automatizar las diferentes etapas de integración, construcción y despliegue de una aplicación web, reduciendo la intervención manual y facilitando la entrega continua de software.