<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <h3>Crear Nuevo Ticket</h3>
        <button class="icon" @click="closeModal">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <form @submit.prevent="createTicket" class="modal-form">
        <div class="form-grid">
          <div class="form-group">
            <label>Título del Ticket *</label>
            <input 
              v-model="form.title" 
              type="text" 
              required 
              placeholder="Describe brevemente el problema..."
              maxlength="200"
            />
          </div>

          <div class="form-group">
            <label>Descripción</label>
            <textarea 
              v-model="form.description" 
              rows="4" 
              placeholder="Proporciona detalles del problema..."
            ></textarea>
          </div>

          <div class="form-group">
            <label>Cliente</label>
            <select v-model="form.cliente">
              <option value="">Seleccionar cliente</option>
              <option v-for="cliente in clientes" :key="cliente.id" :value="cliente.id">
                {{ cliente.nombre }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Consulta</label>
            <select v-model="selectedConsulta" @change="onConsultaChange">
              <option value="">Seleccionar consulta</option>
              <option v-for="consulta in consultas" :key="consulta.id" :value="consulta.id">
                {{ consulta.nombre }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>SubConsulta</label>
            <select v-model="form.sub_consulta" :disabled="!selectedConsulta">
              <option value="">Seleccionar subconsulta</option>
              <option v-for="subConsulta in subConsultas" :key="subConsulta.id" :value="subConsulta.id">
                {{ subConsulta.nombre }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Equipo *</label>
            <select v-model="form.team" required>
              <option value="">Seleccionar equipo</option>
              <option v-for="team in teams" :key="team.id" :value="team.id">
                {{ team.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Prioridad</label>
            <select v-model="form.priority">
              <option value="">Seleccionar prioridad</option>
              <option v-for="priority in priorities" :key="priority.id" :value="priority.id">
                {{ priority.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Categoría</label>
            <select v-model="form.category">
              <option value="">Seleccionar categoría</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Canal</label>
            <select v-model="form.channel">
              <option value="">Seleccionar canal</option>
              <option v-for="channel in channels" :key="channel.id" :value="channel.id">
                {{ channel.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Agente Asignado</label>
            <select v-model="form.agent">
              <option value="">Sin asignar</option>
              <option v-for="agent in agents" :key="agent.id" :value="agent.id">
                {{ agent.user.nombre }}
              </option>
            </select>
          </div>

          <!-- <div class="form-group">
            <label>Tags</label>
            <input 
              v-model="tagsInput" 
              type="text" 
              placeholder="Separar tags con comas (ej: boleta, eps, urgencia)"
            />
            <div class="tags-preview" v-if="form.tags.length > 0">
              <span v-for="tag in form.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div> -->
        </div>

        <div class="modal-actions">
          <button type="button" class="btn ghost" @click="closeModal">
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
import { ref, reactive, watch, onMounted } from 'vue'
import { ticketService, teamService, priorityService, categoryService, channelService, agentService, clienteService, consultaService, subConsultaService } from '@/services'
import type { CreateTicketRequest, Team, Priority, Category, Channel, Agent, Cliente, Consulta, SubConsulta } from '@/types/tickets'
import { useAuthStore } from '@/stores/auth'

// Props
interface Props {
  isOpen: boolean
}
const authStore = useAuthStore()
const userId = authStore.user?.id
const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  close: []
  created: [ticket: any]
}>()

// Estado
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
  extra: {},
  cliente: userId || 0
})

const tagsInput = ref('')
const selectedConsulta = ref<number | ''>('')

// Datos para los selectores
const teams = ref<Team[]>([])
const priorities = ref<Priority[]>([])
const categories = ref<Category[]>([])
const channels = ref<Channel[]>([])
const agents = ref<Agent[]>([])
const clientes = ref<Cliente[]>([])
const consultas = ref<Consulta[]>([])
const subConsultas = ref<SubConsulta[]>([])

// Cargar subconsultas cuando se selecciona una consulta
const onConsultaChange = async () => {
  if (selectedConsulta.value) {
    try {
      subConsultas.value = await subConsultaService.getByConsulta(selectedConsulta.value as number)
      form.sub_consulta = undefined // Limpiar la subconsulta seleccionada
    } catch (error) {
      console.error('Error cargando subconsultas:', error)
      subConsultas.value = []
    }
  } else {
    subConsultas.value = []
    form.sub_consulta = undefined
  }
}

// Cargar datos iniciales
const loadData = async () => {
  try {
    const [teamsRes, prioritiesRes, categoriesRes, channelsRes, agentsRes, clientesRes, consultasRes] = await Promise.all([
      teamService.getAll(),
      priorityService.getActive(),
      categoryService.getRoot(),
      channelService.getActive(),
      agentService.getActive(),
      clienteService.getAll(),
      consultaService.getActive()
    ])

    teams.value = teamsRes.results
    priorities.value = prioritiesRes
    categories.value = categoriesRes
    channels.value = channelsRes
    agents.value = agentsRes
    clientes.value = clientesRes.results || clientesRes
    consultas.value = consultasRes
  } catch (error) {
    console.error('Error cargando datos:', error)
  }
}

// Procesar tags del input
watch(tagsInput, (newValue) => {
  form.tags = newValue
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
})

// Cerrar modal
const closeModal = () => {
  emit('close')
  resetForm()
}

// Resetear formulario
const resetForm = () => {
  form.title = ''
  form.description = ''
  form.cliente = undefined
  form.team = ''
  form.agent = ''
  form.category = ''
  form.sub_consulta = undefined
  form.priority = 0
  form.channel = 0
  form.tags = []
  form.extra = {}
  tagsInput.value = ''
  selectedConsulta.value = ''
  subConsultas.value = []
}

// Crear ticket
const createTicket = async () => {
  loading.value = true
  try {
    const ticket = await ticketService.create(form)
    emit('created', ticket)
    closeModal()
  } catch (error) {
    console.error('Error creando ticket:', error)
    alert('Error al crear el ticket. Inténtalo de nuevo.')
  } finally {
    loading.value = false
  }
}

// Cargar datos cuando se abre el modal
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    loadData()
  }
})

// Cargar datos al montar
onMounted(() => {
  if (props.isOpen) {
    loadData()
  }
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  z-index: 9999;
  padding: 20px;
  overflow-y: auto;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  margin: auto;
  overflow-y: auto;
  min-height: fit-content;
  height: fit-content;
  display: block !important;
  position: relative;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

.modal-header .icon {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}

.modal-header .icon:hover {
  background: #f8fafc;
}

.modal-form {
  padding: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.form-group:first-child,
.form-group:nth-child(2) {
  grid-column: 1 / -1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 13px;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 8px 10px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 13px;
  transition: border-color 0.2s, box-shadow 0.2s;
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

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  padding: 8px 14px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s;
}

.btn.ghost {
  background: #fff;
  color: #374151;
}

.btn.ghost:hover {
  background: #f9fafb;
}

.btn.solid {
  background: #22c55e;
  color: #fff;
  border-color: #22c55e;
}

.btn.solid:hover {
  background: #16a34a;
  border-color: #16a34a;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-group:first-child,
  .form-group:nth-child(2) {
    grid-column: 1;
  }
  
  .modal {
    margin: 10px;
    max-height: calc(100vh - 20px);
  }
}
</style>
