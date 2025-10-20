# Sistema de Creación de Usuarios

## Descripción
Se ha implementado un sistema completo para crear nuevos usuarios desde la vista de Contacts (UsersView). Al hacer clic en el botón "Add Contact", se abre un modal que permite crear usuarios con validación de campos y contraseñas.

## Archivos Creados

### 1. `src/services/usuario.ts`
Servicio para manejar las operaciones CRUD de usuarios con el backend.

**Interfaces:**
- `Usuario`: Representa un usuario existente
- `UsuarioCreate`: Datos requeridos para crear un usuario
- `UsuarioUpdate`: Datos para actualizar un usuario

**Métodos:**
- `getAll()`: Obtener lista de usuarios
- `getById(id)`: Obtener usuario específico
- `create(data)`: Crear nuevo usuario
- `update(id, data)`: Actualizar usuario
- `delete(id)`: Eliminar usuario

### 2. `src/components/modals/UserCreateModal.vue`
Modal para la creación de nuevos usuarios con validación completa.

**Campos del Formulario:**
- **Username** (requerido): Nombre de usuario único
- **Nombre** (requerido): Nombre completo del usuario
- **Email** (requerido): Email válido
- **Contraseña** (requerido): Mínimo 8 caracteres, con visualización toggle
- **Confirmar Contraseña** (requerido): Debe coincidir con la contraseña
- **Estado**: Switch para activar/desactivar el usuario (activo por defecto)

**Características:**
- Validación en tiempo real de contraseñas
- Mostrar/ocultar contraseñas con botón toggle
- Validación de formato de email
- Manejo de errores del backend
- Mensajes de éxito/error
- Estado de carga durante la creación
- Modal no se puede cerrar durante la creación

**Validaciones:**
- Campos requeridos no pueden estar vacíos
- Email debe tener formato válido
- Contraseña debe tener al menos 8 caracteres
- Las contraseñas deben coincidir
- Muestra errores específicos del backend si existen

## Archivos Modificados

### 1. `src/views/UsersView.vue`
Se agregó:
- Importación del componente `UserCreateModal`
- Variable reactiva `showCreateModal` para controlar la visibilidad del modal
- Función `onAdd()` que abre el modal
- Función `handleUserCreated(user)` que se ejecuta cuando se crea un usuario exitosamente
- El nuevo usuario se agrega automáticamente a la tabla

### 2. `src/services/index.ts`
Se exportó el nuevo servicio `usuarioService` para facilitar su importación.

### 3. `src/config/api.ts`
Se agregó el endpoint `USUARIOS: '/usuarios/'` en la configuración de endpoints.

## Flujo de Creación

1. Usuario hace clic en "Add Contact" en UsersView
2. Se abre el modal UserCreateModal
3. Usuario completa el formulario
4. Al hacer clic en "Crear Usuario":
   - Se validan todos los campos
   - Si hay errores, se muestran en el formulario
   - Si todo es válido, se envía la petición al backend
5. Backend responde:
   - **Éxito**: Se muestra mensaje de éxito, se emite evento `created` con el usuario, y el modal se cierra después de 1.5 segundos
   - **Error**: Se muestran los errores específicos del backend en el formulario
6. El nuevo usuario se agrega automáticamente a la lista

## Integración con Backend

El servicio espera que el backend tenga un endpoint `/api/usuarios/` que:

### POST /api/usuarios/
Crear nuevo usuario

**Request Body:**
```json
{
  "username": "string",
  "nombre": "string",
  "email": "string",
  "password": "string",
  "password_confirm": "string",
  "estado": boolean
}
```

**Response (200):**
```json
{
  "id": number,
  "username": "string",
  "nombre": "string",
  "email": "string",
  "estado": boolean,
  "fecha_creacion": "datetime",
  "fecha_actualizacion": "datetime"
}
```

**Response (400) - Errores de validación:**
```json
{
  "username": ["Error message"],
  "email": ["Error message"],
  "password": ["Error message"],
  "non_field_errors": ["Error message"]
}
```

## Validación según UsuarioCreateSerializer

El formulario está diseñado para coincidir con las validaciones del serializer de Django:

```python
class UsuarioCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = Usuario
        fields = ['username', 'nombre', 'email', 'password', 'password_confirm', 'estado']
```

**Validaciones:**
- Las contraseñas deben coincidir (frontend y backend)
- La contraseña debe cumplir con `validate_password` de Django
- El usuario se crea con la contraseña hasheada automáticamente

## Uso

```vue
<template>
  <UserCreateModal
    v-model:open="showModal"
    @created="handleUserCreated"
  />
</template>

<script setup>
import UserCreateModal from '@/components/modals/UserCreateModal.vue'

const showModal = ref(false)

const handleUserCreated = (user) => {
  console.log('Usuario creado:', user)
  // Agregar a lista, recargar datos, etc.
}
</script>
```

## Próximas Mejoras Sugeridas

1. **Cargar usuarios reales desde el backend** en lugar de datos mock
2. **Agregar paginación del lado del servidor** para grandes cantidades de usuarios
3. **Implementar modal de edición** de usuarios existentes
4. **Agregar confirmación** antes de eliminar usuarios
5. **Roles y permisos** para usuarios
6. **Filtros avanzados** por estado, fecha, etc.
7. **Importación masiva** de usuarios desde CSV/Excel

## Notas Técnicas

- El modal usa el componente base `BaseModal` que ya existía en el proyecto
- Las peticiones HTTP usan el servicio `api.ts` con interceptores de autenticación
- El token de autenticación se agrega automáticamente a las peticiones
- Los errores 401 son manejados por los interceptores de axios

