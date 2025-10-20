<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <h3>Actualizar Estado Ticket #{{ ticket?.number || '' }}</h3>
        <button class="icon" @click="closeModal">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <form @submit.prevent="updateTicket" class="modal-form">
        <div class="form-grid">

          <div class="form-group">
            <label>Estado Actual</label>
            <select :value="form.currentStatusId ?? ''" disabled>
              <option :value="form.currentStatusId ?? ''">{{ form.currentStatusName || 'Sin estado' }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Nuevo Estado</label>
            <select v-model.number="form.newStatusId">
              <option value="">Seleccionar estado</option>
              <option v-for="s in availableStatuses" :key="s.id" :value="s.id">{{ s.name }}</option>
            </select>
          </div>

          <div class="form-group">
            <label>Descripción del cambio de estado</label>
            <textarea v-model="form.statusChangeDescription" rows="3" placeholder="Describe el motivo del cambio"></textarea>
          </div>


        </div>

        <div class="modal-actions">
          <button type="button" class="btn ghost" @click="closeModal">
            Cancelar
          </button>
          <button type="submit" class="btn solid" :disabled="loading">
            <span v-if="loading">Guardando...</span>
            <span v-else>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { ticketService, teamService, priorityService, categoryService, channelService, agentService, ticketStatusService } from '@/services'
import type { Team, Priority, Category, Channel, Agent, Ticket, TicketStatus } from '@/types/tickets'

// Props
interface Props {
  isOpen: boolean
  ticket: Ticket | null
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  close: []
  updated: [ticket: Ticket]
}>()

// Estado
const loading = ref(false)

// Formulario
const form = reactive({
  title: '',
  description: '',
  currentStatusId: null as number | null,
  currentStatusName: '',
  newStatusId: null as number | null,
  statusChangeDescription: '',
  priority: '',
  category: '',
  channel: '',
  team: '',
  agent: ''
})

const statuses = ref<TicketStatus[]>([])
const availableStatuses = computed(() => statuses.value.filter(s => s.id !== (form.currentStatusId ?? -1)))

// Datos para los selectores
const teams = ref<Team[]>([])
const priorities = ref<Priority[]>([])
const categories = ref<Category[]>([])
const channels = ref<Channel[]>([])
const agents = ref<Agent[]>([])

// Cargar datos iniciales
const loadData = async () => {
  try {
    const [teamsRes, prioritiesRes, categoriesRes, channelsRes, agentsRes, statusesRes] = await Promise.all([
      teamService.getAll(),
      priorityService.getActive(),
      categoryService.getRoot(),
      channelService.getActive(),
      agentService.getActive(),
      ticketStatusService.getActive()
    ])

    teams.value = teamsRes.results
    priorities.value = prioritiesRes
    categories.value = categoriesRes
    channels.value = channelsRes
    agents.value = agentsRes
    statuses.value = statusesRes
  } catch (error) {
    console.error('Error cargando datos:', error)
  }
}

// Cargar datos del ticket en el formulario
const loadTicketData = () => {
  if (props.ticket) {
    form.title = props.ticket.title || ''
    form.description = props.ticket.description || ''
    form.currentStatusId = props.ticket.status?.id ?? null
    form.currentStatusName = props.ticket.status?.name || props.ticket.status_name || ''
    form.newStatusId = null
    form.statusChangeDescription = ''
    form.priority = props.ticket.priority?.id?.toString() || ''
    form.category = props.ticket.category?.id?.toString() || ''
    form.channel = props.ticket.channel?.id?.toString() || ''
    form.team = props.ticket.team?.id?.toString() || ''
    form.agent = props.ticket.agent_name?.id?.toString() || ''
  }
}

// Cerrar modal
const closeModal = () => {
  emit('close')
  resetForm()
}

// Resetear formulario
const resetForm = () => {
  form.title = ''
  form.description = ''
  form.currentStatusId = null
  form.currentStatusName = ''
  form.newStatusId = null
  form.statusChangeDescription = ''
  form.priority = ''
  form.category = ''
  form.channel = ''
  form.team = ''
  form.agent = ''
}

// Actualizar ticket
const updateTicket = async () => {
  loading.value = true
  try {
    if (!props.ticket?.id) return

    const updateData = {
      title: form.title,
      description: form.description,
      status: form.newStatusId ?? undefined,
      extra: form.statusChangeDescription ? { status_change_description: form.statusChangeDescription } : undefined,
      priority: form.priority ? parseInt(form.priority) : undefined,
      category: form.category ? form.category : undefined,
      channel: form.channel ? parseInt(form.channel) : undefined,
      team: form.team ? form.team : undefined,
      agent: form.agent ? form.agent : undefined
    }

    const updatedTicket = await ticketService.update(props.ticket.id, updateData)
    emit('updated', updatedTicket)
    closeModal()
  } catch (error) {
    console.error('Error actualizando ticket:', error)
    alert('Error al actualizar el ticket. Inténtalo de nuevo.')
  } finally {
    loading.value = false
  }
}

// Cargar datos cuando se abre el modal
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    loadData()
    loadTicketData()
  }
})

// Cargar datos al montar
onMounted(() => {
  if (props.isOpen) {
    loadData()
    loadTicketData()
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
