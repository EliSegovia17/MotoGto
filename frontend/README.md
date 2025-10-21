# MotoGto Frontend - Angular Application

Frontend de la aplicación MotoGto construido con Angular 17 y TypeScript.

## Características

- Angular 17 con Standalone Components
- TypeScript estricto
- Diseño responsivo
- Autenticación JWT
- Guards y interceptors
- Lazy loading
- Formularios reactivos

## Comandos

\`\`\`bash
# Instalar dependencias
npm install

# Desarrollo
npm start
# o
ng serve

# Build producción
npm run build
# o
ng build --configuration production

# Tests
npm test
\`\`\`

## Estructura

\`\`\`
src/
├── app/
│   ├── core/              # Servicios, guards, interceptors
│   │   ├── guards/        # Auth y admin guards
│   │   ├── interceptors/  # HTTP interceptors
│   │   ├── models/        # Interfaces TypeScript
│   │   └── services/      # Servicios de API
│   ├── features/          # Componentes por funcionalidad
│   │   ├── admin/         # Panel de administración
│   │   ├── auth/          # Login y registro
│   │   ├── brands/        # Marcas
│   │   ├── categories/    # Categorías
│   │   ├── home/          # Página principal
│   │   ├── motorcycles/   # Catálogo de motos
│   │   ├── orders/        # Órdenes
│   │   └── profile/       # Perfil de usuario
│   ├── shared/            # Componentes compartidos
│   │   └── components/    # Navbar, Footer
│   ├── app.component.ts   # Componente raíz
│   └── app.routes.ts      # Configuración de rutas
├── environments/          # Configuración de entornos
└── styles.css            # Estilos globales
\`\`\`

## Configuración

Editar \`src/environments/environment.ts\`:

\`\`\`typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
\`\`\`

## Rutas

- \`/\` - Home
- \`/login\` - Iniciar sesión
- \`/register\` - Registro
- \`/motorcycles\` - Catálogo
- \`/motorcycles/:id\` - Detalle de moto
- \`/brands\` - Marcas
- \`/categories\` - Categorías
- \`/profile\` - Perfil (requiere auth)
- \`/orders\` - Mis órdenes (requiere auth)
- \`/admin/*\` - Panel admin (requiere rol admin)

## Despliegue

\`\`\`bash
ng build --configuration production
\`\`\`

Los archivos se generarán en \`dist/motogto-frontend/\`
\`\`\`
