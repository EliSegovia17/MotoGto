# MotoGto - Aplicación Web Escalable MEAN Stack

Aplicación web completa para la gestión y venta de motocicletas, construida con el stack MEAN (MongoDB, Express, Angular, Node.js) y TypeScript.

## Características Principales

### Arquitectura
- **Backend**: Node.js + Express + TypeScript
- **Frontend**: Angular 17 (Standalone Components) + TypeScript
- **Base de Datos**: MongoDB con Mongoose
- **Autenticación**: JWT (JSON Web Tokens)

### Funcionalidades

#### Sistema de Autenticación
- Registro e inicio de sesión de usuarios
- 3 roles de usuario:
  - **Guest** (No autenticado): Puede ver motocicletas, marcas, categorías y reseñas aprobadas
  - **User** (Usuario autenticado): Todo lo de Guest + crear reseñas, realizar órdenes, gestionar perfil
  - **Admin** (Administrador): Control total del sistema con panel de administración

#### 5 Entidades con CRUD Completo
1. **Users** (Usuarios)
   - Gestión de perfiles
   - Autenticación y autorización
   
2. **Motorcycles** (Motocicletas)
   - Catálogo completo con imágenes
   - Especificaciones técnicas
   - Filtros por marca, categoría y precio
   - Sistema de búsqueda

3. **Brands** (Marcas)
   - Información de fabricantes
   - Logo y país de origen
   - Sitio web oficial

4. **Categories** (Categorías)
   - Clasificación de motocicletas
   - Iconos personalizados
   - Descripciones detalladas

5. **Reviews** (Reseñas)
   - Sistema de calificación (1-5 estrellas)
   - Comentarios de usuarios
   - Aprobación por administrador

6. **Orders** (Órdenes) - Bonus
   - Historial de compras
   - Seguimiento de estado
   - Dirección de envío

### Diseño Responsivo
- Mobile-first design
- Adaptable a tablets y desktop
- Navegación optimizada para todos los dispositivos

### Manejo de Errores
- Interceptor HTTP para errores globales
- Validación de formularios en tiempo real
- Mensajes de error descriptivos
- Logging en desarrollo

## Estructura del Proyecto

\`\`\`
motogto-mean/
├── backend/                 # API REST con Node.js/Express
│   ├── src/
│   │   ├── controllers/    # Lógica de negocio
│   │   ├── middlewares/    # Auth, validación, errores
│   │   ├── models/         # Esquemas de Mongoose
│   │   ├── routes/         # Definición de endpoints
│   │   ├── utils/          # Utilidades (JWT, errores)
│   │   └── server.ts       # Punto de entrada
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/               # Aplicación Angular
    ├── src/
    │   ├── app/
    │   │   ├── core/       # Servicios, guards, interceptors
    │   │   ├── features/   # Componentes por funcionalidad
    │   │   └── shared/     # Componentes compartidos
    │   ├── environments/   # Configuración de entornos
    │   └── styles.css      # Estilos globales
    ├── angular.json
    ├── package.json
    └── tsconfig.json
\`\`\`

## Instalación y Configuración

### Requisitos Previos
- Node.js v18 o superior
- MongoDB v6 o superior
- npm o yarn

### Backend

1. Navegar al directorio del backend:
\`\`\`bash
cd backend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configurar variables de entorno:
\`\`\`bash
cp .env.example .env
\`\`\`

Editar \`.env\` con tus configuraciones:
\`\`\`env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/motogto
JWT_SECRET=tu-clave-secreta-super-segura
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200
\`\`\`

4. Iniciar MongoDB:
\`\`\`bash
mongod
\`\`\`

5. Iniciar el servidor:
\`\`\`bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
\`\`\`

El servidor estará disponible en \`http://localhost:3000\`

### Frontend

1. Navegar al directorio del frontend:
\`\`\`bash
cd frontend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configurar la URL del API en \`src/environments/environment.ts\`:
\`\`\`typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
\`\`\`

4. Iniciar la aplicación:
\`\`\`bash
npm start
\`\`\`

La aplicación estará disponible en \`http://localhost:4200\`

## API Endpoints

### Autenticación
- \`POST /api/auth/register\` - Registrar usuario
- \`POST /api/auth/login\` - Iniciar sesión
- \`GET /api/auth/me\` - Obtener perfil (requiere auth)
- \`PATCH /api/auth/profile\` - Actualizar perfil (requiere auth)

### Motocicletas
- \`GET /api/motorcycles\` - Listar todas (público)
- \`GET /api/motorcycles/:id\` - Obtener una (público)
- \`POST /api/motorcycles\` - Crear (admin)
- \`PATCH /api/motorcycles/:id\` - Actualizar (admin)
- \`DELETE /api/motorcycles/:id\` - Eliminar (admin)

### Marcas
- \`GET /api/brands\` - Listar todas (público)
- \`GET /api/brands/:id\` - Obtener una (público)
- \`POST /api/brands\` - Crear (admin)
- \`PATCH /api/brands/:id\` - Actualizar (admin)
- \`DELETE /api/brands/:id\` - Eliminar (admin)

### Categorías
- \`GET /api/categories\` - Listar todas (público)
- \`GET /api/categories/:id\` - Obtener una (público)
- \`POST /api/categories\` - Crear (admin)
- \`PATCH /api/categories/:id\` - Actualizar (admin)
- \`DELETE /api/categories/:id\` - Eliminar (admin)

### Reseñas
- \`GET /api/reviews/motorcycle/:motorcycleId\` - Listar por moto (público)
- \`POST /api/reviews/motorcycle/:motorcycleId\` - Crear (user)
- \`PATCH /api/reviews/:id\` - Actualizar propia (user)
- \`DELETE /api/reviews/:id\` - Eliminar propia (user)
- \`PATCH /api/reviews/:id/approve\` - Aprobar (admin)

### Órdenes
- \`GET /api/orders\` - Listar todas (admin)
- \`GET /api/orders/my-orders\` - Mis órdenes (user)
- \`GET /api/orders/:id\` - Obtener una (user/admin)
- \`POST /api/orders\` - Crear (user)
- \`PATCH /api/orders/:id/status\` - Actualizar estado (admin)
- \`DELETE /api/orders/:id\` - Eliminar (admin)

## Seguridad

- Contraseñas hasheadas con bcrypt (10 rounds)
- Tokens JWT con expiración configurable
- Validación de datos con Mongoose y express-validator
- CORS configurado
- Helmet para headers de seguridad HTTP
- Variables de entorno para datos sensibles
- Middleware de autenticación y autorización

## Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- Helmet
- Morgan (logging)

### Frontend
- Angular 17
- TypeScript
- RxJS
- Angular Router
- Reactive Forms
- HTTP Client
- Standalone Components

## Características Técnicas

### Backend
- Arquitectura MVC
- Middleware personalizado
- Manejo centralizado de errores
- Validación de datos
- Logging de requests
- Tipado estático con TypeScript

### Frontend
- Componentes standalone (sin NgModules)
- Lazy loading de rutas
- Guards de autenticación
- Interceptors HTTP
- Signals para estado reactivo
- Formularios reactivos
- Diseño responsivo con CSS puro

## Próximas Mejoras

- [ ] Sistema de carrito de compras
- [ ] Integración con pasarela de pagos
- [ ] Notificaciones en tiempo real
- [ ] Chat de soporte
- [ ] Sistema de favoritos
- [ ] Comparador de motocicletas
- [ ] Galería de imágenes mejorada
- [ ] Exportación de reportes (admin)
- [ ] Dashboard con estadísticas
- [ ] Tests unitarios y e2e

## Licencia

MIT

## Autor

Proyecto desarrollado para la materia de Aplicaciones Web Escalables
\`\`\`
