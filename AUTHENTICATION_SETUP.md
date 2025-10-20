# Sistema de Autenticación - Vue Professional App

## Resumen de Implementación

Se ha implementado un sistema completo de autenticación con protección de rutas para la aplicación Vue Professional App.

## Características Implementadas

### 1. **Store de Autenticación** (`src/stores/auth.ts`)
- Manejo completo del estado de autenticación
- Interfaz con API backend en `http://127.0.0.1:8000/auth/login/`
- Persistencia en localStorage
- Gestión de perfiles y permisos
- Tipos TypeScript completos

### 2. **Protección de Rutas** (`src/router/index.ts`)
- Guards de navegación automáticos
- Redirección a login cuando no está autenticado
- Protección por roles (staff/admin)
- Redirección post-login a la ruta original

### 3. **Componente de Login** (`src/pages/auth/Login.vue`)
- Formulario completo con validación
- Integración con el store de autenticación
- Manejo de errores
- Botón para datos de ejemplo
- Estados de carga

### 4. **Topbar con Usuario** (`src/shared/Topbar.vue`)
- Saludo personalizado con nombre del usuario
- Avatar generado automáticamente
- Dropdown con opciones de usuario
- Funcionalidad de logout
- Información del usuario autenticado

### 5. **Layouts Responsivos**
- DashboardLayout para rutas protegidas
- AuthLayout para páginas de autenticación
- Integración automática basada en meta de rutas

## Flujo de Autenticación

### Login
1. Usuario completa el formulario de login
2. Se envía POST a `http://127.0.0.1:8000/auth/login/` con:
   ```json
   {
     "username": "anibal_smith",
     "nombre": "Anibal Smith", 
     "email": "anibal.smith@example.com",
     "password": "Eli-edu4655",
     "password_confirm": "Eli-edu4655",
     "estado": true
   }
   ```

3. Backend responde con:
   ```json
   {
     "message": "Login exitoso",
     "token": "585ed09eb457d7252875c1e51b0e963e3a7a930e",
     "user": { /* datos del usuario */ },
     "perfiles": [ /* perfiles y componentes */ ]
   }
   ```

4. Se guarda en localStorage y store
5. Redirección automática al dashboard

### Protección de Rutas
- Rutas con `meta.requiresAuth: true` requieren autenticación
- Rutas con `meta.requiresStaff: true` requieren usuario staff
- Rutas con `meta.hideForAuth: true` se ocultan para usuarios autenticados
- Redirección automática con query `redirect` para volver después del login

### Logout
1. Se limpia el store y localStorage
2. Redirección automática a `/auth/login`

## Estructura de Datos

### Usuario
```typescript
interface User {
  id: number
  username: string
  nombre: string
  email: string
  estado: boolean
  is_staff: boolean
}
```

### Perfil
```typescript
interface Perfil {
  id: number
  nombre: string
  descripcion: string
  componentes: Componente[]
}
```

## Rutas Configuradas

- `/` - Dashboard (requiere auth)
- `/dashboard` - Dashboard alternativo (requiere auth)
- `/auth/login` - Login (oculto si autenticado)
- `/profile` - Perfil de usuario (requiere auth)
- `/admin` - Administración (requiere staff)
- `/about` - Acerca de (público)

## Uso de Permisos

El store incluye una función `hasPermission(componenteNombre)` para verificar si el usuario tiene acceso a un componente específico basado en sus perfiles.

## Inicialización

La aplicación verifica automáticamente el estado de autenticación al cargar (`src/main.ts`), restaurando la sesión desde localStorage si existe.

## Pruebas

Para probar el sistema:
1. Usar el botón "Usar datos de ejemplo" en el login
2. Verificar redirección al dashboard
3. Probar logout desde el dropdown del usuario
4. Intentar acceder a rutas protegidas sin autenticación

## Notas Técnicas

- Se usa Pinia para el estado global
- TypeScript para tipado fuerte
- Bootstrap para estilos
- Vue Router para navegación
- Fetch API para llamadas HTTP
