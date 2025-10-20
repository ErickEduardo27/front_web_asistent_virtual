<template>
  <section class="ticket-create-wrap">
    <header class="page-header">
      <h1>Crear Nuevo Ticket</h1>
      <p class="subtitle">Selecciona el tipo de consulta para crear tu ticket</p>
    </header>

    <!-- Formulario superior -->
    <div class="form-section">
      <div class="input-group">
        <label>
          <span class="label-text">Número de Teléfono</span>
          <div class="input-wrapper">
            <svg class="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <input 
              v-model="form.phone" 
              type="tel" 
              placeholder="Ej: 987654321"
              :class="{ error: errors.phone }"
            />
          </div>
          <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
        </label>

        <label>
          <span class="label-text">Equipo *</span>
          <div class="select-wrapper">
            <svg class="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <select 
              v-model="form.team" 
              :class="{ error: errors.team }"
            >
              <option value="">Seleccionar equipo</option>
              <option v-for="team in teams" :key="team.id" :value="team.id">
                {{ team.name }}
              </option>
            </select>
          </div>
          <span v-if="errors.team" class="error-text">{{ errors.team }}</span>
        </label>
      </div>
    </div>

    <!-- Sección de Consultas -->
    <div class="consultas-section">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        ¿Qué tipo de consulta necesitas?
      </h2>
      
      <div v-if="loadingConsultas" class="loading-state">
        <div class="spinner"></div>
        <p>Cargando consultas...</p>
      </div>

      <div v-else class="cards-grid">
        <div 
          v-for="consulta in consultas" 
          :key="consulta.id"
          class="consulta-card"
          :class="{ selected: form.consulta === consulta.id }"
          @click="selectConsulta(consulta.id)"
        >
          <div class="card-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h3 class="card-title">{{ consulta.nombre }}</h3>
          <p v-if="consulta.descripcion" class="card-description">{{ consulta.descripcion }}</p>
          <div class="card-badge" v-if="form.consulta === consulta.id">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Seleccionado
          </div>
        </div>
      </div>
    </div>

    <!-- Sección de SubConsultas -->
    <transition name="slide-fade">
      <div v-if="form.consulta && subConsultas.length > 0" class="subconsultas-section">
        <h2 class="section-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          Especifica tu consulta
        </h2>

        <div v-if="loadingSubConsultas" class="loading-state">
          <div class="spinner"></div>
          <p>Cargando opciones...</p>
        </div>

        <div v-else class="cards-grid subconsultas-grid">
          <div 
            v-for="subConsulta in subConsultas" 
            :key="subConsulta.id"
            class="subconsulta-card"
            :class="{ selected: form.subConsulta === subConsulta.id }"
            @click="selectSubConsulta(subConsulta.id)"
          >
            <div class="card-check">
              <svg v-if="form.subConsulta === subConsulta.id" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div class="card-content">
              <h4 class="card-title">{{ subConsulta.nombre }}</h4>
              <p v-if="subConsulta.descripcion" class="card-description">{{ subConsulta.descripcion }}</p>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Sección de Descripción -->
    <transition name="slide-fade">
      <div v-if="form.subConsulta" class="description-section">
        <h2 class="section-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          Describe tu problema (Opcional)
        </h2>

        <textarea 
          v-model="form.description" 
          placeholder="Proporciona más detalles sobre tu consulta..."
          rows="4"
          class="description-textarea"
        ></textarea>
      </div>
    </transition>

    <!-- Botones de acción -->
    <div class="actions-section">
      <button 
        type="button" 
        class="btn btn-secondary" 
        @click="resetForm"
      >
        Cancelar
      </button>
      <button 
        type="button" 
        class="btn btn-primary" 
        @click="createTicket"
        :disabled="!canSubmit || loading"
      >
        <svg v-if="loading" class="spinner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>
        <span v-if="loading">Creando ticket...</span>
        <span v-else>Crear Ticket</span>
      </button>
    </div>

    <!-- Modal de éxito -->
    <transition name="modal-fade">
      <div v-if="showSuccessModal" class="modal-overlay" @click="closeSuccessModal">
        <div class="success-modal" @click.stop>
          <div class="success-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h2>¡Ticket Creado Exitosamente!</h2>
          <p>Tu ticket <strong>{{ createdTicketNumber }}</strong> ha sido registrado.</p>
          <div class="success-actions">
            <button class="btn btn-primary" @click="closeSuccessModal">
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ticketService, teamService, consultaService, subConsultaService, channelService, ticketStatusService } from '@/services'
import type { Team, Consulta, SubConsulta } from '@/types/tickets'
import { useAuthStore } from '@/stores/auth'
import { TicketStatusService } from '@/services/ticket-status'
import { HistoryTicketService } from '@/services/history-ticket'

const router = useRouter()

const authStore = useAuthStore()
const userId = authStore.user?.id

const clienteId = authStore.user?.cliente_id

// Estado
const loading = ref(false)
const loadingConsultas = ref(false)
const loadingSubConsultas = ref(false)
const showSuccessModal = ref(false)
const createdTicketNumber = ref('')

// Datos
const teams = ref<Team[]>([])
const consultas = ref<Consulta[]>([])
const subConsultas = ref<SubConsulta[]>([])

// Formulario
const form = ref({
  phone: '',
  team: '',
  consulta: null as number | null,
  subConsulta: null as number | null,
  description: ''
})

// Errores
const errors = ref({
  phone: '',
  team: ''
})

// Computed
const canSubmit = computed(() => {
  /* return form.value.team && form.value.consulta && form.value.subConsulta */
  return  form.value.consulta && form.value.subConsulta
})

// Métodos
const loadTeams = async () => {
  try {
    const response = await teamService.getAll()
    teams.value = response.results || response
  } catch (error) {
    console.error('Error cargando equipos:', error)
  }
}

const loadConsultas = async () => {
  loadingConsultas.value = true
  try {
    consultas.value = await consultaService.getActive()
  } catch (error) {
    console.error('Error cargando consultas:', error)
  } finally {
    loadingConsultas.value = false
  }
}

const selectConsulta = async (consultaId: number) => {
  form.value.consulta = consultaId
  form.value.subConsulta = null
  
  // Cargar subconsultas
  loadingSubConsultas.value = true
  try {
    subConsultas.value = await subConsultaService.getByConsulta(consultaId)
  } catch (error) {
    console.error('Error cargando subconsultas:', error)
    subConsultas.value = []
  } finally {
    loadingSubConsultas.value = false
  }
}

const selectSubConsulta = (subConsultaId: number) => {
  form.value.subConsulta = subConsultaId
}

const validateForm = (): boolean => {
  errors.value = {
    phone: '',
    team: ''
  }

  let isValid = true

  if (!form.value.team) {
    errors.value.team = 'Debes seleccionar un equipo'
    isValid = false
  }

  return isValid
}

const createTicket = async () => {
  /* if (!validateForm()) {
    return
  } */

  loading.value = true
  try {
    // Obtener el canal "Web" por defecto
    let channelId = 1
    let ticketStatusId = 1
    try {
      const channels = await channelService.getActive()
      const webChannel = channels.find((c: any) => c.code === 'Web')
      if (webChannel) channelId = webChannel.id
    } catch (error) {
      console.warn('No se pudo obtener el canal')
    }

    //Obtener el id del estado inicial
    try {
      const ticketStatus = await ticketStatusService.getActive()
      const ticketStatusInitial = ticketStatus.find((c: any) => c.name === 'Nuevo')
      if (ticketStatusInitial) ticketStatusId = ticketStatusInitial.id
    } catch (error) {
      console.warn('No se pudo obtener el estado inicial')
    }

    // Obtener la subconsulta seleccionada para usar su nombre como título
    const selectedSubConsulta = subConsultas.value.find(sc => sc.id === form.value.subConsulta)
    const selectedConsulta = consultas.value.find(c => c.id === form.value.consulta)

    // Preparar datos del ticket
    const ticketData = {
      title: selectedSubConsulta?.nombre || selectedConsulta?.nombre || 'Consulta',
      description: form.value.description || `Consulta sobre ${selectedSubConsulta?.nombre || selectedConsulta?.nombre}`,
      team: form.value.team,
      sub_consulta: form.value.subConsulta ?? undefined,
      channel: channelId,
      status: ticketStatusId,
      tags: [],
      extra: {
        phone: form.value.phone
      },
      cliente: clienteId || 0
    }

    const ticket = await ticketService.create(ticketData)
    createdTicketNumber.value = ticket.number || `#${ticket.id}`

    await new HistoryTicketService().create({
      ticket: ticket.id,
      estado: ticketStatusId,
      descripcion:  `Se crea el ticket ${ticket.number}, desde Web`,
      justificacion: '',
      cambiado_por_id: userId || 0
    })
    
    showSuccessModal.value = true
  } catch (error) {
    console.error('Error creando ticket:', error)
    alert('Error al crear el ticket. Por favor, intenta de nuevo.')
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  form.value = {
    phone: '',
    team: '',
    consulta: null,
    subConsulta: null,
    description: ''
  }
  subConsultas.value = []
  errors.value = {
    phone: '',
    team: ''
  }
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
  resetForm()
  // Opcional: redirigir a la lista de tickets
  // router.push({ name: 'tickets' })
}

// Lifecycle
onMounted(() => {
  loadTeams()
  loadConsultas()
})
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.ticket-create-wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

/* Header */
.page-header {
  margin-bottom: 32px;
  text-align: center;
}

.page-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
}

/* Form Section */
.form-section {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.input-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-text {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.input-wrapper,
.select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 12px;
  color: #9ca3af;
  pointer-events: none;
}

input,
select {
  width: 100%;
  padding: 12px 12px 12px 44px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s;
  background: #fff;
}

input:focus,
select:focus {
  outline: none;
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

input.error,
select.error {
  border-color: #ef4444;
}

.error-text {
  font-size: 12px;
  color: #ef4444;
  margin-top: -4px;
}

/* Section Titles */
.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 20px;
}

.section-title svg {
  color: #22c55e;
}

/* Consultas Section */
.consultas-section {
  margin-bottom: 32px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  background: #f9fafb;
  border-radius: 12px;
  border: 2px dashed #e5e7eb;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #22c55e;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  color: #6b7280;
  font-size: 14px;
  margin: 0;
}

/* Cards Grid */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.subconsultas-grid {
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}

/* Consulta Card */
.consulta-card {
  background: #fff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.consulta-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #22c55e, #16a34a);
  transform: scaleX(0);
  transition: transform 0.3s;
}

.consulta-card:hover {
  border-color: #22c55e;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.15);
  transform: translateY(-2px);
}

.consulta-card:hover::before {
  transform: scaleX(1);
}

.consulta-card.selected {
  border-color: #22c55e;
  background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
  box-shadow: 0 8px 16px rgba(34, 197, 94, 0.2);
}

.consulta-card.selected::before {
  transform: scaleX(1);
}

.card-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #f0fdf4, #dcfce7);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.consulta-card.selected .card-icon {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.card-icon svg {
  color: #22c55e;
}

.consulta-card.selected .card-icon svg {
  color: #fff;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 8px 0;
}

.card-description {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

.card-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #22c55e;
  color: #fff;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  margin-top: 16px;
}

.card-badge svg {
  flex-shrink: 0;
}

/* SubConsulta Card */
.subconsultas-section {
  margin-bottom: 32px;
}

.subconsulta-card {
  background: #fff;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.subconsulta-card:hover {
  border-color: #22c55e;
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.1);
}

.subconsulta-card.selected {
  border-color: #22c55e;
  background: #f0fdf4;
}

.card-check {
  width: 24px;
  height: 24px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: #fff;
  transition: all 0.2s;
}

.subconsulta-card.selected .card-check {
  background: #22c55e;
  border-color: #22c55e;
}

.card-check svg {
  color: #fff;
}

.card-content {
  flex: 1;
}

.subconsulta-card .card-title {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 4px 0;
}

.subconsulta-card .card-description {
  font-size: 12px;
  color: #6b7280;
  margin: 0;
}

/* Description Section */
.description-section {
  margin-bottom: 32px;
}

.description-textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  transition: all 0.2s;
}

.description-textarea:focus {
  outline: none;
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

/* Actions */
.actions-section {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 2px solid #e5e7eb;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.btn-secondary {
  background: #fff;
  border-color: #e5e7eb;
  color: #374151;
}

.btn-secondary:hover {
  background: #f9fafb;
}

.btn-primary {
  background: #22c55e;
  color: #fff;
  border-color: #22c55e;
}

.btn-primary:hover {
  background: #16a34a;
  border-color: #16a34a;
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.spinner-icon {
  animation: spin 0.8s linear infinite;
}

/* Success Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.success-modal {
  background: #fff;
  border-radius: 16px;
  padding: 48px;
  max-width: 480px;
  text-align: center;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.success-icon {
  width: 96px;
  height: 96px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  animation: scale-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes scale-in {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.success-icon svg {
  color: #fff;
}

.success-modal h2 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 12px 0;
}

.success-modal p {
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 32px 0;
}

.success-actions {
  display: flex;
  justify-content: center;
}

/* Animations */
.slide-fade-enter-active {
  transition: all 0.4s ease;
}

.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from {
  transform: translateY(-20px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .ticket-create-wrap {
    padding: 16px;
  }

  .page-header h1 {
    font-size: 24px;
  }

  .input-group {
    grid-template-columns: 1fr;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }

  .actions-section {
    flex-direction: column-reverse;
  }

  .btn {
    width: 100%;
  }

  .success-modal {
    padding: 32px 24px;
  }
}
</style>
