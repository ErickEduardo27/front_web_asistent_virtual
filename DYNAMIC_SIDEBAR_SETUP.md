# Sidebar Dinámico - Vue Professional App

## Resumen de Implementación

Se ha implementado un sidebar completamente dinámico que se construye automáticamente basado en los componentes que el usuario tiene acceso según sus perfiles de autenticación.

## Características Implementadas

### 1. **Sidebar Dinámico** (`src/shared/Sidebar.vue`)
- **Componentes dinámicos**: Se generan automáticamente desde los perfiles del usuario
- **Soporte para jerarquías**: Preparado para componentes padre e hijos
- **Iconos automáticos**: Cada componente tiene su icono correspondiente
- **Navegación inteligente**: Rutas automáticas basadas en el nombre del componente
- **Estado activo**: Resalta el componente actual en la navegación

### 2. **Mapeo de Componentes**
```typescript
// Mapeo de nombres a rutas
const routeMap = {
  'Dashboard': '/dashboard',
  'Bandejas de tickets': '/tickets',
  'Chat': '/chat',
  'Colas/Grupos': '/queues',
  'Usuarios': '/users',
  'Equipos & Horarios': '/teams',
  'Perfiles': '/profiles'
}

// Mapeo de nombres a iconos
const iconMap = {
  'Dashboard': 'bi bi-house-door',
  'Bandejas de tickets': 'bi bi-inbox',
  'Chat': 'bi bi-chat-dots',
  'Colas/Grupos': 'bi bi-people',
  'Usuarios': 'bi bi-person-gear',
  'Equipos & Horarios': 'bi bi-clock-history',
  'Perfiles': 'bi bi-person-badge'
}
```

### 3. **Vistas Creadas**
Se han creado vistas específicas para cada componente:

- **TicketsView.vue** - Gestión de bandejas de tickets
- **ChatView.vue** - Chat en vivo con interfaz completa
- **QueuesView.vue** - Gestión de colas y grupos
- **UsersView.vue** - Gestión de usuarios
- **TeamsView.vue** - Equipos y horarios de trabajo
- **ProfilesView.vue** - Gestión de perfiles del sistema
- **ComponentView.vue** - Vista genérica para componentes dinámicos

### 4. **Rutas Configuradas**
Todas las rutas están configuradas en el router con:
- Protección de autenticación
- Layout de dashboard
- Títulos dinámicos
- Meta información

## Estructura de Datos

### Componente Base
```typescript
interface Componente {
  id: number
  nombre: string
  descripcion: string
  children?: Componente[]  // Para futuras jerarquías
}
```

### Flujo de Datos
1. **Login** → Usuario recibe perfiles con componentes
2. **Store** → Almacena perfiles y componentes
3. **Sidebar** → Extrae y ordena componentes únicos
4. **Renderizado** → Genera navegación dinámica

## Funcionalidades

### 1. **Extracción de Componentes**
```typescript
const userComponents = computed(() => {
  const components: Componente[] = []
  
  // Extrae componentes únicos de todos los perfiles
  authStore.perfiles.forEach(perfil => {
    perfil.componentes.forEach(componente => {
      const existingComponent = components.find(c => c.id === componente.id)
      if (!existingComponent) {
        components.push({
          ...componente,
          children: []
        })
      }
    })
  })
  
  return components
})
```

### 2. **Soporte para Jerarquías**
- **Componentes padre**: Se pueden expandir/contraer
- **Componentes hijos**: Se muestran como subitems
- **Navegación directa**: Componentes sin hijos van directamente a su ruta

### 3. **Estados Visuales**
- **Activo**: Resalta el componente actual
- **Expandido**: Muestra componentes hijos
- **Hover**: Efectos visuales en collapsed mode

## Personalización

### Agregar Nuevo Componente
1. **Agregar al mapeo de rutas** en `getComponentRoute()`
2. **Agregar al mapeo de iconos** en `getComponentIcon()`
3. **Crear la vista** correspondiente
4. **Agregar la ruta** en el router

### Ejemplo de Nuevo Componente
```typescript
// En getComponentRoute()
'Reportes': '/reports'

// En getComponentIcon()
'Reportes': 'bi bi-graph-up'

// Crear src/views/ReportsView.vue
// Agregar ruta en router/index.ts
```

## Ventajas del Sistema

### 1. **Escalabilidad**
- Fácil agregar nuevos componentes
- No requiere modificar el sidebar
- Configuración centralizada

### 2. **Seguridad**
- Solo muestra componentes autorizados
- Basado en perfiles de usuario
- Protección a nivel de ruta

### 3. **Mantenibilidad**
- Código limpio y organizado
- Separación de responsabilidades
- Fácil debugging

### 4. **Experiencia de Usuario**
- Navegación intuitiva
- Iconos descriptivos
- Estados visuales claros

## Próximas Mejoras

### 1. **Componentes Anidados**
- Implementar soporte completo para jerarquías
- Navegación multi-nivel
- Breadcrumbs automáticos

### 2. **Permisos Granulares**
- Permisos por acción (crear, editar, eliminar)
- Componentes condicionales
- Botones dinámicos

### 3. **Personalización**
- Orden personalizable
- Favoritos
- Temas por componente

## Uso

El sidebar se actualiza automáticamente cuando:
- El usuario hace login
- Se actualizan los perfiles
- Se cambian los permisos

No requiere intervención manual, todo es dinámico basado en los datos del backend.
