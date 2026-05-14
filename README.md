# Prueba Técnica - Sistema de Publicaciones

Aplicación web para la gestión de publicaciones. Permite crear, listar, ver detalle, editar y eliminar publicaciones mediante un backend desarrollado con NestJS, MongoDB Atlas y un frontend desarrollado con React + Vite.

---

## Tecnologías utilizadas

### Backend
- NestJS
- TypeScript
- MongoDB Atlas
- Mongoose
- @nestjs/config
- class-validator
- class-transformer
- Swagger
- Docker

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Icons
- Sonner
- Material UI
- Docker
- Nginx

---

## Estructura general del proyecto

```txt
.
├── backend/
│   ├── Dockerfile
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── publicaciones/
│       │   ├── dto/
│       │   ├── schemas/
│       │   ├── publicaciones.controller.ts
│       │   ├── publicaciones.module.ts
│       │   └── publicaciones.service.ts
│       ├── app.module.ts
│       └── main.ts
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
│       ├── config/
│       ├── Dashboard/
│       ├── hooks/
│       └── App.jsx
│
└── docker-compose.yml
```

---

## Funcionalidades principales

La aplicación permite:

- Crear publicaciones.
- Listar todas las publicaciones registradas.
- Buscar publicaciones por título.
- Ver el detalle completo de una publicación.
- Editar la información de una publicación existente.
- Eliminar una publicación.

---

## Modelo de publicación

Cada publicación contiene los siguientes campos:

```txt
Título
Descripción
Autor
Fecha de creación
Estado: Activo/Inactivo
```

Ejemplo de JSON para crear una publicación:

```json
{
  "titulo": "Mi primera publicación",
  "descripcion": "Esta es una publicación de prueba creada desde NestJS y MongoDB Atlas.",
  "autor": "Rafael",
  "estado": "Activo"
}
```

---

## Endpoints principales

```txt
POST    /publicaciones        Crear publicación
GET     /publicaciones        Listar publicaciones
GET     /publicaciones/:id    Ver detalle de una publicación
PATCH   /publicaciones/:id    Editar publicación
DELETE  /publicaciones/:id    Eliminar publicación
```

---

## Configuración del backend para ejecución local

Para levantar el backend de forma local, se debe crear un archivo `.env` dentro de la carpeta `backend`.

Ya se incluye un archivo `.env.example` como referencia. Únicamente se debe agregar la cadena de conexión de MongoDB Atlas.

Ejemplo:

```env
MONGODB_URI=mongodb+srv://USUARIO:PASSWORD@CLUSTER.mongodb.net/NOMBRE_BASE_DATOS?retryWrites=true&w=majority&appName=PruebaTecnica
```

> Importante: no se debe subir el archivo `.env` real al repositorio.

Luego, dentro de la carpeta `backend`, ejecutar:

```bash
npm install
npm run start:dev
```

Para compilar el proyecto:

```bash
npm run build
```

Para iniciar en modo producción después de compilar:

```bash
npm run start:prod
```

---

## Configuración de MongoDB Atlas

Para usar la aplicación se debe contar con una base de datos en MongoDB Atlas.

Pasos generales:

1. Crear un proyecto en MongoDB Atlas.
2. Crear un cluster.
3. Crear un usuario de base de datos.
4. Configurar el acceso de red.
5. Obtener la cadena de conexión.
6. Colocar la cadena en la variable `MONGODB_URI`.

La conexión se configura en NestJS mediante `@nestjs/config` y `MongooseModule`.

Ejemplo usado en `app.module.ts`:

```ts
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
    }),

    PublicacionesModule,
  ],
})
export class AppModule {}
```

---

## Configuración del módulo de publicaciones

Para poder insertar, consultar, actualizar y eliminar datos en MongoDB, se utiliza un schema de Mongoose.

En el módulo de publicaciones se registra el schema de la siguiente manera:

```ts
import { MongooseModule } from '@nestjs/mongoose';
import { Publicacion, PublicacionSchema } from './schemas/publicacion.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Publicacion.name,
        schema: PublicacionSchema,
      },
    ]),
  ],
  controllers: [PublicacionesController],
  providers: [PublicacionesService],
})
export class PublicacionesModule {}
```

Esto permite inyectar el modelo en el servicio y usar métodos como:

```ts
find()
findById()
findByIdAndUpdate()
findByIdAndDelete()
save()
```

---

## Configuración del frontend para ejecución local

Dentro de la carpeta `frontend`, ejecutar:

```bash
npm install
npm run dev
```

El frontend utiliza Vite y se comunica con el backend mediante la ruta:

```txt
/api
```

En desarrollo, esta ruta se configura con el proxy de Vite para redirigir las peticiones al backend.

Ejemplo:

```js
server: {
  proxy: {
    "/api": {
      target: "http://localhost:3000",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
}
```

---

## Ejecución con Docker Compose

En la raíz del proyecto se encuentra el archivo `docker-compose.yml`.

Contenido de referencia:

```yaml
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: backend_publicaciones
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      PORT: 3000
      MONGODB_URI: "Agregar Cadena de Conexion"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: frontend_publicaciones
    restart: unless-stopped
    ports:
      - "80:80"
    depends_on:
      - backend
```

Para levantar la aplicación completa:

```bash
docker compose up --build
```

Luego abrir en el navegador:

```txt
http://localhost
```

---

## Comunicación entre frontend y backend en Docker

El frontend se sirve con Nginx. Las peticiones a `/api/` son redirigidas al servicio del backend.

Ejemplo de configuración en `nginx.conf`:

```nginx
server {
    listen 80;

    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://backend:3000/;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Con esta configuración, cuando el frontend realiza una petición a:

```txt
/api/publicaciones
```

Nginx la redirige internamente a:

```txt
http://backend:3000/publicaciones
```

---

## Dependencias instaladas

### Backend

```bash
npm install --save @nestjs/swagger
npm install @nestjs/config class-validator class-transformer
npm install @nestjs/mongoose mongoose
```

### Frontend

```bash
npm i react-icons
npm i axios
npm i react-router-dom
npm install tailwindcss @tailwindcss/vite
npm install sonner
npm install @mui/material @emotion/react @emotion/styled
```

---

## Uso de Git

Durante el desarrollo se utilizó Git para el control de versiones del proyecto.

Se recomienda mantener:

- Un repositorio ordenado.
- Commits descriptivos.
- Archivos de configuración correctamente ubicados.
- Variables sensibles fuera del repositorio.

---

## Notas importantes

- Para ejecución local del backend, crear el archivo `backend/.env` usando como base `backend/.env.example`.
- Para ejecución con Docker Compose, agregar la cadena de conexión directamente en la variable `MONGODB_URI` del servicio `backend`.
- El backend debe estar conectado correctamente a MongoDB Atlas para que las publicaciones se guarden.
- La solución es funcional y ejecutable localmente mediante Docker Compose.
- 
---

## Autor - Tobías Rafael Zamora Santos
Proyecto desarrollado como parte de la prueba técnica.