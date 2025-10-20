# Servicios API - Sistema de Tickets

Este directorio contiene todos los servicios para interactuar con la API del backend del sistema de tickets.

## Estructura

```
src/services/
├── api.ts                    # Cliente HTTP base con Axios
├── index.ts                  # Exportaciones de todos los servicios
├── priority.ts              # CRUD para Prioridades
├── ticket-status.ts         # CRUD para Estados de Tickets
├── channel.ts               # CRUD para Canales
├── team.ts                  # CRUD para Equipos
├── agent.ts                 # CRUD para Agentes
├── category.ts              # CRUD para Categorías
├── sla-policy.ts            # CRUD para Políticas SLA
├── ticket.ts                # CRUD para Tickets (principal)
├── ticket-event.ts          # CRUD para Eventos de Tickets
├── ticket-comment.ts        # CRUD para Comentarios
├── ticket-attachment.ts     # CRUD para Adjuntos
├── satisfaction-survey.ts   # CRUD para Encuestas de Satisfacción
├── chat-platform.ts         # CRUD para Plataformas de Chat
├── chat-session.ts          # CRUD para Sesiones de Chat
├── chat-message.ts          # CRUD para Mensajes de Chat
└── README.md               # Esta documentación
```

## Uso Básico

### Importar servicios

```typescript
import { 
  ticketService, 
  priorityService, 
  teamService 
} from '@/services'
```

### Ejemplos de uso

#### Listar tickets
```typescript
// Obtener todos los tickets
const tickets = await ticketService.getAll()

// Con filtros y paginación
const tickets = await ticketService.getAll({
  page: 1,
  page_size: 25,
  status: 1,
  priority: 2,
  search: 'problema'
})
```

#### Crear un ticket
```typescript
const newTicket = await ticketService.create({
  title: 'Problema con el sistema',
  description: 'Descripción detallada...',
  team: 'team-uuid',
  priority: 1,
  category: 'category-uuid',
  channel: 1,
  tags: ['urgente', 'sistema']
})
```

#### Actualizar un ticket
```typescript
const updatedTicket = await ticketService.update('ticket-uuid', {
  title: 'Nuevo título',
  status: 2
})
```

#### Asignar agente a un ticket
```typescript
await ticketService.assignAgent('ticket-uuid', 'agent-uuid')
```

#### Cambiar estado del ticket
```typescript
await ticketService.changeStatus('ticket-uuid', 3) // 3 = Resuelto
```

## Servicios Disponibles

### ticketService
- `getAll(params)` - Listar tickets
- `getById(id)` - Obtener ticket por ID
- `create(data)` - Crear ticket
- `update(id, data)` - Actualizar ticket
- `delete(id)` - Eliminar ticket
- `assignAgent(id, agentId)` - Asignar agente
- `changeStatus(id, statusId)` - Cambiar estado
- `changePriority(id, priorityId)` - Cambiar prioridad
- `resolve(id, note?)` - Resolver ticket
- `close(id, note?)` - Cerrar ticket
- `reopen(id, note?)` - Reabrir ticket
- `getByAgent(agentId)` - Tickets por agente
- `getByTeam(teamId)` - Tickets por equipo
- `getOverdueSLA()` - Tickets con SLA vencido
- `getStats()` - Estadísticas
- `search(query)` - Buscar tickets

### priorityService
- `getAll(params)` - Listar prioridades
- `getById(id)` - Obtener por ID
- `create(data)` - Crear prioridad
- `update(id, data)` - Actualizar
- `delete(id)` - Eliminar
- `getActive()` - Prioridades activas

### teamService
- `getAll(params)` - Listar equipos
- `getById(id)` - Obtener por ID
- `create(data)` - Crear equipo
- `update(id, data)` - Actualizar
- `delete(id)` - Eliminar
- `getWithAgents(id)` - Equipo con agentes
- `assignAgents(id, agentIds)` - Asignar agentes

### agentService
- `getAll(params)` - Listar agentes
- `getById(id)` - Obtener por ID
- `create(userId)` - Crear agente
- `update(id, data)` - Actualizar
- `delete(id)` - Eliminar
- `getActive()` - Agentes activos
- `getByTeam(teamId)` - Agentes por equipo

## Manejo de Errores

Todos los servicios manejan errores de forma consistente:

```typescript
try {
  const tickets = await ticketService.getAll()
} catch (error) {
  console.error('Error cargando tickets:', error)
  // El error ya fue loggeado por el interceptor de Axios
}
```

## Autenticación

El servicio API base maneja automáticamente:
- Agregar token de autenticación a las peticiones
- Redirigir al login si el token expira (401)
- Manejar refresh de tokens

## Configuración

La configuración de la API se encuentra en `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8000/api',
  TIMEOUT: 10000,
  // ... más configuraciones
}
```

## Tipos TypeScript

Todos los tipos están definidos en `src/types/tickets.ts`:

```typescript
import type { 
  Ticket, 
  Priority, 
  Team, 
  CreateTicketRequest 
} from '@/types/tickets'
```

## Ejemplo Completo de Componente

```vue
<template>
  <div>
    <button @click="loadTickets">Cargar Tickets</button>
    <div v-if="loading">Cargando...</div>
    <div v-else>
      <div v-for="ticket in tickets" :key="ticket.id">
        {{ ticket.title }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ticketService } from '@/services'
import type { Ticket } from '@/types/tickets'

const tickets = ref<Ticket[]>([])
const loading = ref(false)

const loadTickets = async () => {
  loading.value = true
  try {
    const response = await ticketService.getAll()
    tickets.value = response.results
  } catch (error) {
    console.error('Error:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTickets()
})
</script>
```
