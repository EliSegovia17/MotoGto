# MotoGto Backend API

Backend API RESTful para la aplicación MotoGto construida con Node.js, Express, MongoDB y TypeScript.

## Características

- **Stack MEAN**: MongoDB, Express, Angular (frontend separado), Node.js
- **TypeScript**: Tipado estático para mayor seguridad
- **Autenticación JWT**: Sistema de autenticación con JSON Web Tokens
- **3 Roles de Usuario**: Guest (no autenticado), User, Admin
- **5 Entidades CRUD**: Users, Motorcycles, Brands, Categories, Reviews, Orders
- **Validación**: Validación de datos con Mongoose
- **Manejo de Errores**: Sistema centralizado de manejo de errores
- **Seguridad**: Helmet, CORS, bcrypt para contraseñas

## Requisitos Previos

- Node.js (v18 o superior)
- MongoDB (v6 o superior)
- npm o yarn

## Instalación

1. Instalar dependencias:
\`\`\`bash
cd backend
npm install
\`\`\`

2. Configurar variables de entorno:
\`\`\`bash
cp .env.example .env
\`\`\`

Editar `.env` con tus configuraciones:
\`\`\`env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/motogto
JWT_SECRET=tu-clave-secreta-super-segura
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200
\`\`\`

3. Iniciar MongoDB:
\`\`\`bash
mongod
\`\`\`

4. Iniciar el servidor:
\`\`\`bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
\`\`\`

## Estructura del Proyecto

\`\`\`
backend/
├── src/
│   ├── controllers/      # Controladores de rutas
│   ├── middlewares/      # Middlewares (auth, error handling)
│   ├── models/          # Modelos de Mongoose
│   ├── routes/          # Definición de rutas
│   ├── utils/           # Utilidades (JWT, errores)
│   ├── types/           # Tipos de TypeScript
│   └── server.ts        # Punto de entrada
├── .env.example         # Ejemplo de variables de entorno
├── package.json
└── tsconfig.json
\`\`\`

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/me` - Obtener perfil (requiere auth)
- `PATCH /api/auth/profile` - Actualizar perfil (requiere auth)

### Motocicletas
- `GET /api/motorcycles` - Listar todas (público)
- `GET /api/motorcycles/:id` - Obtener una (público)
- `POST /api/motorcycles` - Crear (admin)
- `PATCH /api/motorcycles/:id` - Actualizar (admin)
- `DELETE /api/motorcycles/:id` - Eliminar (admin)

### Marcas
- `GET /api/brands` - Listar todas (público)
- `GET /api/brands/:id` - Obtener una (público)
- `POST /api/brands` - Crear (admin)
- `PATCH /api/brands/:id` - Actualizar (admin)
- `DELETE /api/brands/:id` - Eliminar (admin)

### Categorías
- `GET /api/categories` - Listar todas (público)
- `GET /api/categories/:id` - Obtener una (público)
- `POST /api/categories` - Crear (admin)
- `PATCH /api/categories/:id` - Actualizar (admin)
- `DELETE /api/categories/:id` - Eliminar (admin)

### Reseñas
- `GET /api/reviews/motorcycle/:motorcycleId` - Listar por moto (público)
- `POST /api/reviews/motorcycle/:motorcycleId` - Crear (user)
- `PATCH /api/reviews/:id` - Actualizar propia (user)
- `DELETE /api/reviews/:id` - Eliminar propia (user)
- `PATCH /api/reviews/:id/approve` - Aprobar (admin)

### Órdenes
- `GET /api/orders` - Listar todas (admin)
- `GET /api/orders/my-orders` - Mis órdenes (user)
- `GET /api/orders/:id` - Obtener una (user/admin)
- `POST /api/orders` - Crear (user)
- `PATCH /api/orders/:id/status` - Actualizar estado (admin)
- `DELETE /api/orders/:id` - Eliminar (admin)

## Roles y Permisos

### Guest (No autenticado)
- Ver motocicletas, marcas, categorías
- Ver reseñas aprobadas

### User (Autenticado)
- Todo lo de Guest
- Crear/editar/eliminar sus propias reseñas
- Crear órdenes
- Ver sus propias órdenes
- Actualizar su perfil

### Admin
- Todo lo de User
- CRUD completo de motocicletas
- CRUD completo de marcas
- CRUD completo de categorías
- Aprobar reseñas
- Ver todas las órdenes
- Actualizar estado de órdenes

## Manejo de Errores

El API retorna errores en formato JSON:

\`\`\`json
{
  "status": "error",
  "message": "Descripción del error"
}
\`\`\`

Códigos de estado HTTP:
- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Seguridad

- Contraseñas hasheadas con bcrypt
- Autenticación JWT
- Validación de datos con Mongoose
- CORS configurado
- Helmet para headers de seguridad
- Variables de entorno para datos sensibles
