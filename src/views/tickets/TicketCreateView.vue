<template>
  <div class="ticket-create-wrap">
    <header class="header">
      <h2>Crear Nuevo Ticket</h2>
      <button class="btn ghost" @click="$router.back()">
        <svg class="i" viewBox="0 0 24 24">
          <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Volver
      </button>
    </header>

    <div class="card">
      <form @submit.prevent="createTicket" class="form">
        <div class="form-grid">
          <div class="form-group">
            <label>Título del Ticket *</label>
            <input 
              v-model="form.title" 
              type="text" 
              required 
              placeholder="Describe brevemente el problema..."
            />
          </div>

          <div class="form-group">
            <label>Descripción *</label>
            <textarea 
              v-model="form.description" 
              required 
              rows="4" 
              placeholder="Proporciona detalles del problema..."
            ></textarea>
          </div>

          <div class="form-group">
           <!--  <label>Equipo *</label>
            <select v-model="form.team" required>
              <option value="">Seleccionar equipo</option>
              <option v-for="team in teams" :key="team.id" :value="team.id">
                {{ team.name }}
              </option>
            </select> -->
          </div>

          <div class="form-group">
            <label>Prioridad</label>
            <!-- <select v-model="form.priority">
              <option value="">Seleccionar prioridad</option>
              <option v-for="priority in priorities" :key="priority.id" :value="priority.id">
                {{ priority.name }}
              </option>
            </select> -->
          </div>

          <div class="form-group">
            <label>Categoría</label>
            <!-- <select v-model="form.category">
              <option value="">Seleccionar categoría</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select> -->
          </div>

          <div class="form-group">
            <label>Canal</label>
            <!-- <select v-model="form.channel">
              <option value="">Seleccionar canal</option>
              <option v-for="channel in channels" :key="channel.id" :value="channel.id">
                {{ channel.name }}
              </option>
            </select> -->
          </div>

          <div class="form-group">
            <label>Agente Asignado</label>
            <!-- <select v-model="form.agent">
              <option value="">Sin asignar</option>
              <option v-for="agent in agents" :key="agent.id" :value="agent.id">
                {{ agent.nombre }}
              </option>
            </select> -->
          </div>

          <div class="form-group">
            <label>Tags</label>
            <input 
              v-model="tagsInput" 
              type="text" 
              placeholder="Separar tags con comas (ej: boleta, eps, urgencia)"
            />
            <div class="tags-preview" v-if="form.tags.length > 0">
              <span v-for="tag in form.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn ghost" @click="$router.back()">
            Cancelar
          </button>
          <button type="submit" class="btn solid" :disabled="loading">
            <span v-if="loading">Creando...</span>
            <span v-else>Crear Ticket</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ticketService, teamService, priorityService, categoryService, channelService, agentService } from '@/services'
import type { CreateTicketRequest } from '@/types/tickets'

const router = useRouter()
const loading = ref(false)

// Formulario
const form = reactive<CreateTicketRequest>({
  title: '',
  description: '',
  team: '',
  agent: '',
  category: '',
  priority: 0,
  channel: 0,
  tags: [],
  extra: {}
})

const tagsInput = ref('')

// Datos para los selectores
const teams = ref([])
const priorities = ref([])
const categories = ref([])
const channels = ref([])
const agents = ref([])

// Cargar datos iniciales
/* onMounted(async () => {
  try {
    const [teamsRes, prioritiesRes, categoriesRes, channelsRes, agentsRes] = await Promise.all([
      teamService.getAll(),
      priorityService.getActive(),
      categoryService.getRoot(),
      channelService.getActive(),
      agentService.getActive()
    ])

    teams.value = teamsRes.results
    priorities.value = prioritiesRes
    categories.value = categoriesRes
    channels.value = channelsRes
    agents.value = agentsRes
  } catch (error) {
    console.error('Error cargando datos:', error)
  }
}) */

// Procesar tags del input
watch(tagsInput, (newValue) => {
  form.tags = newValue
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
})

// Crear ticket
const createTicket = async () => {
  loading.value = true
  try {
    const ticket = await ticketService.create(form)
    router.push({ name: 'ticket-detail', params: { id: ticket.id } })
  } catch (error) {
    console.error('Error creando ticket:', error)
    alert('Error al crear el ticket. Inténtalo de nuevo.')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.ticket-create-wrap {
  padding: 16px;
  max-width: 800px;
  margin: 0 auto;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.header h2 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  padding: 8px 16px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid #e5e7eb;
  text-decoration: none;
  background: #fff;
  color: #374151;
}

.btn.ghost {
  background: #fff;
  color: #374151;
}

.btn.solid {
  background: #22c55e;
  color: #fff;
  border-color: #22c55e;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn .i {
  width: 18px;
  height: 18px;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group:first-child,
.form-group:nth-child(2) {
  grid-column: 1 / -1;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

.tags-preview {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.tag {
  background: #e9f2ff;
  color: #2563eb;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-group:first-child,
  .form-group:nth-child(2) {
    grid-column: 1;
  }
}
</style>
