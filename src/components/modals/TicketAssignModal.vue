<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <h3>Asignar Ticket #{{ ticket?.number || '' }}</h3>
        <button class="icon" @click="closeModal">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <form @submit.prevent="assignTicket" class="modal-form">
        <div class="form-grid">

          <div class="form-group">
            <label>Agente *</label>
            <select v-model="form.agent" required>
              <option value="">Seleccionar agente</option>
              <option v-for="agent in allAgents" :key="agent.id" :value="agent.id">
                {{ agent.user_name }}
              </option>
            </select>
          </div>

          <!-- <div class="form-group">
            <label>Cambiar Estado</label>
            <select v-model="form.status">
              <option value="">Mantener estado actual</option>
              <option value="Nuevo">Nuevo</option>
              <option value="En proceso">En proceso</option>
              <option value="Resuelto">Resuelto</option>
              <option value="Cerrado">Cerrado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>

          <div class="form-group">
            <label>Cambiar Prioridad</label>
            <select v-model="form.priority">
              <option value="">Mantener prioridad actual</option>
              <option v-for="priority in priorities" :key="priority.id" :value="priority.id">
                {{ priority.name }}
              </option>
            </select>
          </div> -->
        </div>

        <!-- <div class="form-group">
          <label>Comentario de Asignación (Opcional)</label>
          <textarea 
            v-model="form.comment" 
            rows="3" 
            placeholder="Agregar comentario sobre la asignación..."
          ></textarea>
        </div> -->

        <div class="modal-actions">
          <button type="button" class="btn ghost" @click="closeModal">
            Cancelar
          </button>
          <button type="submit" class="btn solid" :disabled="loading || !form.agent">
            <span v-if="loading">Asignando...</span>
            <span v-else>Asignar Ticket</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { ticketService, teamService, priorityService, agentService, usuarioService, ticketStatusService } from '@/services'
import type { Team, Priority, Agent, Ticket } from '@/types/tickets'
import type { Usuario } from '@/services/usuario'
import { HistoryTicketService } from '@/services/history-ticket'
import { useAuthStore } from '@/stores/auth'

// Props
interface Props {
  isOpen: boolean
  ticket: Ticket | null
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  close: []
  assigned: [ticket: Ticket]
}>()

// Estado
const loading = ref(false)

// Formulario
const form = reactive({
  team: '',
  agent: '',
  status: '',
  priority: '',
  comment: ''
})

// Datos para los selectores
const teams = ref<Team[]>([])
const priorities = ref<Priority[]>([])
const allAgents = ref<Agent[]>([])

// Agentes disponibles según el equipo seleccionado
const availableAgents = computed(() => {
  /* if (!form.team) return []
  const teamId = parseInt(form.team)
  return allAgents.value.filter(agent => 
    agent.teams && agent.teams.some(team => team.id == team.id)
  ) */
})

// Cargar datos iniciales
const loadData = async () => {
  try {
    const [teamsRes, prioritiesRes, agentsRes] = await Promise.all([
      teamService.getAll(),
      priorityService.getActive(),
      agentService.getActive()
    ])

    teams.value = teamsRes.results
    priorities.value = prioritiesRes
    allAgents.value = agentsRes
    console.log('allAgents', allAgents.value)
  } catch (error) {
    console.error('Error cargando datos:', error)
  }
}

// Cargar datos del ticket en el formulario
const loadTicketData = () => {
  if (props.ticket) {
    form.team = props.ticket.team?.id?.toString() || ''
    form.agent = props.ticket.agent_name?.id?.toString() || ''
    form.status = ''
    form.priority = ''
    form.comment = ''
  }
}

// Manejar cambio de equipo
const onTeamChange = () => {
  form.agent = '' // Resetear agente cuando cambia el equipo
}

// Cerrar modal
const closeModal = () => {
  emit('close')
  resetForm()
}

// Resetear formulario
const resetForm = () => {
  form.team = ''
  form.agent = ''
  form.status = ''
  form.priority = ''
  form.comment = ''
}
const authStore = useAuthStore()
const userId = authStore.user?.id
// Asignar ticket
const assignTicket = async () => {
  loading.value = true
  let ticketStatusId = 1
  try {
    if (!props.ticket?.id) return

    const assignData = {
      agent: form.agent
    }
     //Obtener el id del estado inicial
     try {
      const ticketStatus = await ticketStatusService.getActive()
      const ticketStatusInitial = ticketStatus.find((c: any) => c.name === 'Asignado')
      if (ticketStatusInitial) ticketStatusId = ticketStatusInitial.id
    } catch (error) {
      console.warn('No se pudo obtener el estado inicial')
    }

    const assignedTicket = await ticketService.assign(props.ticket.id, assignData)

    await new HistoryTicketService().create({
      ticket: props.ticket.id,
      estado: ticketStatusId,
      descripcion:  `Se asigna el ticket a ${assignedTicket.agent_name}`,
      justificacion: '',
      cambiado_por_id: userId
    })

    emit('assigned', assignedTicket)
    closeModal()
  } catch (error) {
    console.error('Error asignando ticket:', error)
    alert('Error al asignar el ticket. Inténtalo de nuevo.')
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
  max-width: 700px;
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

.form-group input.readonly {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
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
  
  .modal {
    margin: 10px;
    max-height: calc(100vh - 20px);
  }
}
</style>
