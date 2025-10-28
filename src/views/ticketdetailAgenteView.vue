<template>
  <div class="detail-page-wrapper">
    <!-- Modern Header with Back Button -->
    <div class="header-section">
      <button class="btn-back" @click="goBack">
        <i class="bi bi-arrow-left"></i>
        <span>Volver a Tickets</span>
      </button>
    </div>

    <div class="container-xl">
      <div class="row g-4">
        <!-- LEFT: Items / Afectaciones del ticket -->
        <div class="col-12 col-lg-8">
          <!-- Main Ticket Card -->
          <div class="modern-card ticket-header-card">
            <div class="card-gradient-header">
              <div class="header-content">
                <div>
                  <h2 class="ticket-title">
                    {{ isTicket ? `#${model.code}` : `Ticket` }}
                  </h2>
                  <p class="ticket-meta">
                    <i class="bi bi-calendar3"></i>
                    {{ model.created_at }}
                    <span class="separator">•</span>
                    <i class="bi bi-broadcast"></i>
                    <span v-if="isTicket">{{ model.channel }}</span>
                    <span v-else>Draft Orders</span>
                  </p>
                </div>
                <!-- <button class="btn-action btn-add" @click="onAddItem">
                  <i class="bi bi-plus-circle-fill"></i>
                  {{ isTicket ? 'Add Note' : 'Add Item' }}
                </button> -->
              </div>
            </div>

            <!-- Skeleton Loading -->
            <div v-if="loading" class="mt-4">
              <div class="skeleton-card">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-subtitle"></div>
                <div class="skeleton-line skeleton-text"></div>
                <div class="skeleton-line skeleton-text"></div>
              </div>
            </div>

            <!-- Content -->
            <div v-else class="content-grid">
              <!-- Consulta Section -->
              <div v-if="model.meta?.category" class="info-box category-box">
                <div class="box-header">
                  <i class="bi bi-question-circle-fill"></i>
                  <span>Categoría</span>
                </div>
                <p class="box-content">{{ model.meta.category }}</p>
              </div>

              <!-- Sub Consulta Section -->
              <div v-if="model.subConsulta" class="info-box subcategory-box">
                <div class="box-header">
                  <i class="bi bi-list-ul"></i>
                  <span>Sub-categoría</span>
                </div>
                <p class="box-content">{{ model.subConsulta }}</p>
              </div>

              <!-- Description Section -->
              <div v-if="model.items?.[0]?.subtitle" class="info-box description-box">
                <div class="box-header">
                  <i class="bi bi-file-earmark-text"></i>
                  <span>Descripción</span>
                </div>
                <p class="box-content">{{ model.items[0].subtitle }}</p>
              </div>

              <!-- Tags Section -->
              <div v-if="model.items?.[0]?.tags?.length" class="tags-section">
                <div class="box-header">
                  <i class="bi bi-tag-fill"></i>
                  <span>Etiquetas</span>
                </div>
                <div class="tags-container">
                  <span v-for="tag in model.items[0].tags" :key="tag" class="tag-badge">
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Timeline Card -->
          <div class="modern-card timeline-card mt-4">
            <div class="card-header-modern">
              <div>
                <h5 class="card-title-modern">
                  <i class="bi bi-clock-history"></i>
                  Historial del Ticket
                </h5>
              </div>
              <button class="btn-action btn-download" @click="onDownload">
                <i class="bi bi-download"></i>
                {{ isTicket ? 'Log' : 'Invoice' }}
              </button>
            </div>

            <div v-if="loading" class="mt-3">
              <div class="skeleton-card">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-text"></div>
                <div class="skeleton-line skeleton-text"></div>
              </div>
            </div>

            <div v-else class="timeline-wrapper">
              <div v-for="(ev, idx) in model.timeline" :key="idx" class="timeline-item-modern">
                <!-- Timeline Point -->
                <div class="timeline-indicator">
                  <div class="timeline-point-circle" :class="getTimelineVariant(ev.variant || 'primary')">
                    <i :class="getTimelineIcon(ev.estado_nombre)"></i>
                  </div>
                  <div v-if="idx < model.timeline.length - 1" class="timeline-line"></div>
                </div>

                <!-- Timeline Content -->
                <div class="timeline-body">
                  <div class="timeline-header-row">
                    <h6 class="timeline-event-title">{{ ev.estado_nombre }}</h6>
                    <div class="timeline-event-time-container">
                      <!-- <span class="timeline-event-time">{{ formatTimeAgo(ev.fecha_cambio || '') }}</span> -->
                      <span class="timeline-event-time">{{new Date(ev.fecha_cambio).toLocaleString() || '' }}</span>
                    </div>
                  </div>

                  <p class="timeline-event-description">
                    {{ ev.descripcion }}
                    <a v-if="ev.more" href="#" class="timeline-link">[más info]</a>
                  </p>

                  <div v-if="ev.labels?.length" class="timeline-tags">
                    <span v-for="lab in ev.labels" :key="lab" class="timeline-tag">{{ lab }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT: Summary / Meta -->
        <div class="col-12 col-lg-4">
          <!-- Status Summary Card -->
          <div class="modern-card summary-card">
            <div class="card-header-modern">
              <h5 class="card-title-modern">
                {{ isTicket ? 'Resumen del Ticket' : 'Order Summary' }}
              </h5>
              <span class="status-badge" :class="statusBadgeClass(model.status)">
                {{ model.status }}
              </span>
            </div>

            <div v-if="loading" class="mt-3">
              <div class="skeleton-card">
                <div class="skeleton-line skeleton-subtitle"></div>
                <div class="skeleton-line skeleton-text"></div>
              </div>
            </div>

            <div v-else class="summary-content">
              <template v-if="!isTicket">
                <div class="summary-row">
                  <span class="label">Subtotal:</span>
                  <span class="value">{{ currency(itemsSubtotal) }}</span>
                </div>
                <div class="summary-row">
                  <span class="label">Descuento:</span>
                  <span class="value discount">-{{ currency(model.summary.discount) }}</span>
                </div>
                <div class="summary-row">
                  <span class="label">Impuesto:</span>
                  <span class="value">{{ currency(model.summary.tax) }}</span>
                </div>
                <div class="summary-row">
                  <span class="label">Envío:</span>
                  <span class="value">{{ currency(model.summary.shipping) }}</span>
                </div>
                <div class="divider"></div>
                <div class="summary-row total">
                  <span class="label">Total:</span>
                  <span class="value total-value">{{ currency(grandTotal) }}</span>
                </div>
              </template>

              <template v-else>
                <div class="summary-row">
                  <span class="label">Prioridad:</span>
                  <span class="value priority" :class="'priority-' + (model.priority?.toLowerCase() || 'low')">
                    {{ model.priority }}
                  </span>
                </div>
                <div class="summary-row">
                  <span class="label">SLA:</span>
                  <span class="value">{{ model.sla_target }}</span>
                </div>
                <div class="summary-row">
                  <span class="label">Canal:</span>
                  <span class="value">{{ model.channel }}</span>
                </div>
                <div class="divider"></div>
                <div class="summary-row">
                  <span class="label">Próxima acción:</span>
                  <span class="value action">{{ model.next_action }}</span>
                </div>
              </template>
            </div>
          </div>

          <!-- Information Card -->
          <div class="modern-card info-card mt-4">
            <div class="card-header-modern">
              <h5 class="card-title-modern">
                {{ isTicket ? 'Información del Solicitante' : 'Order Information' }}
              </h5>
            </div>

            <div v-if="loading" class="mt-3">
              <div class="skeleton-card">
                <div class="skeleton-line skeleton-subtitle"></div>
                <div class="skeleton-line skeleton-text"></div>
              </div>
            </div>

            <ul v-else class="info-list">
              <li class="info-item">
                <div class="info-icon">
                  <i class="bi bi-person-circle"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Usuario</span>
                  <span class="info-value">@{{ model.user?.username || 'Usuario' }}</span>
                </div>
              </li>
              <li class="info-item">
                <div class="info-icon">
                  <i class="bi bi-person-fill"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Nombre</span>
                  <span class="info-value">{{ model.user?.nombre || 'Sin nombre' }}</span>
                </div>
              </li>
              <li class="info-item">
                <div class="info-icon">
                  <i class="bi bi-envelope-fill"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Email</span>
                  <a href="#" class="info-value link">{{ model.user?.email || 'Sin email' }}</a>
                </div>
              </li>

              <template v-if="!isTicket">
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-credit-card-fill"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Pago Total</span>
                    <span class="info-value">{{ currency(model.summary.paid_total) }}</span>
                  </div>
                </li>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-calendar-event"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Fecha de Orden</span>
                    <span class="info-value">{{ model.order_date }}</span>
                  </div>
                </li>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-truck"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Empresa de Envío</span>
                    <span class="info-value">{{ model.courier }}</span>
                  </div>
                </li>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-geo-alt-fill"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Dirección</span>
                    <span class="info-value">{{ model.address.line }}</span>
                  </div>
                </li>
              </template>

              <template v-else>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-tag-fill"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Categoría</span>
                    <span class="info-value">{{ model.meta?.category || 'Sin categoría' }}</span>
                  </div>
                </li>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-person-badge"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Asignado a</span>
                    <span class="info-value">{{ model.agent_name || 'Sin asignar' }}</span>
                  </div>
                </li>
                <li class="info-item">
                  <div class="info-icon">
                    <i class="bi bi-arrow-repeat"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">Última Actualización</span>
                    <span class="info-value">{{ model.meta?.updated_at || 'Sin actualización' }}</span>
                  </div>
                </li>
              </template>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ticketService } from '@/services'

interface TimelineEvent {
  estado_nombre: string
  fecha_cambio: string
  descripcion: string
  more?: boolean
  labels?: string[]
  variant?: string
}
interface Item {
  id?: number
  title?: string
  subtitle?: string
  tags?: string[]
  effort?: string
  thumb?: string
  price?: number
  qty?: number
}
interface User {
  username: string
  nombre?: string
  name?: string
  email: string
}
interface TicketResponse {
  number?: string
  created_at?: string
  channel_name?: string
  status_name?: string
  priority?: { name: string }
  updated_at?: string
  cliente_nombre?: string
  consulta_nombre?: string
  agent?: { user?: { nombre?: string } }
  sub_consulta_nombre?: string
  title?: string
  description?: string
  tags?: string[]
  estado_nombre?: string
  historial?: TimelineEvent[]
  agent_name?: string
}

/** Vista en modo ticket */
const mode = 'ticket'
const isTicket = computed(() => mode === 'ticket')

const loading = ref(true)
const route = useRoute()
const router = useRouter()
const ticketId = computed(() => route.params.id)

const model = reactive<{
  code: string
  created_at: string
  channel: string
  status: string
  priority: string
  sla_target: string
  next_action: string
  agent_name: string
  items: Item[]
  summary: { discount: number; tax: number; shipping: number; paid_total: number }
  order_date: string
  delivery_date: string
  courier: string
  address: { line: string }
  meta: { category: string; assigned_to: string; updated_at: string }
  subConsulta: string | null
  user: User
  timeline: TimelineEvent[]
}>({
  code: '',
  created_at: '',
  channel: '',
  status: '',
  priority: '',
  sla_target: 'Respond < 2h · Resolve < 24h',
  next_action: 'Customer validation',
  agent_name: '',
  items: [],
  summary: { discount: 80, tax: 180.7, shipping: 20, paid_total: 2450 },
  order_date: '31 Dec 2023',
  delivery_date: '05 Jan 2024',
  courier: 'FedEx Corporation',
  address: { line: '718 Bingamon Branch Road, Central Valley, NY 10917' },
  meta: { category: 'Access / Payroll', assigned_to: 'Agent: S. Ponce', updated_at: '10 min ago' },
  subConsulta: null,
  user: { username: 'donFlo', name: 'Don Flowers', email: 'DonFlowers@jourrapide.com' },
  timeline: []
})

const itemsSubtotal = computed(() =>
  isTicket.value ? 0 : model.items.reduce((acc: number, r: Item) => acc + ((r.price || 0) * (r.qty || 0)), 0)
)
const grandTotal = computed(() =>
  isTicket.value ? 0 : itemsSubtotal.value - (model.summary?.discount || 0) + (model.summary?.tax || 0) + (model.summary?.shipping || 0)
)

function currency(n: number): string {
  return `$${n.toFixed(2)}`
}
function statusBadgeClass(status: string): string {
  const map: Record<string, string> = {
    'Payment pending': 'badge-warning',
    'Paid': 'badge-success',
    'Open': 'badge-primary',
    'In progress': 'badge-info',
    'Closed': 'badge-secondary'
  }
  return map[status] || 'badge-light'
}
function getTimelineIcon(estado: string): string {
  const iconMap: Record<string, string> = {
    'Nuevo': 'bi bi-star-fill',
    'En progreso': 'bi bi-hourglass-split',
    'Pendiente': 'bi bi-hourglass-top',
    'Completado': 'bi bi-check-circle-fill',
    'Cerrado': 'bi bi-check2-all',
    'Actualizado': 'bi bi-arrow-repeat',
    'Asignado': 'bi bi-person-check-fill',
    'Comentario': 'bi bi-chat-fill',
    'Tarea finalizada': 'bi bi-check-circle-fill',
    'Tarea vencida': 'bi bi-exclamation-circle-fill',
    'Nueva tarea': 'bi bi-plus-circle-fill',
    'Nuevo comentario': 'bi bi-chat-fill',
    'Nueva reunión': 'bi bi-calendar-event',
    'default': 'bi bi-dot'
  }
  return iconMap[estado] || iconMap['default']
}
function getTimelineVariant(variant: string): string {
  const variantMap: Record<string, string> = {
    'success': 'success',
    'danger': 'danger',
    'primary': 'primary',
    'info': 'info',
    'warning': 'warning',
    'secondary': 'secondary'
  }
  return variantMap[variant] || 'primary'
}
/* function formatTimeAgo(date: string | Date): string {
  if (!date) return ''
  const now = new Date()
  const eventDate = new Date(date)
  const diffMs = now.getTime() - eventDate.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  if (diffMins < 1) return 'Justo ahora'
  if (diffMins < 60) return `${diffMins} min ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  if (diffDays < 30) return eventDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  return eventDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
} */

const loadTicketData = async () => {
  try {
    loading.value = true
    const response: TicketResponse = await ticketService.getById(ticketId.value.toString())

    model.code = response.number || ''
    model.created_at = response.created_at ? new Date(response.created_at).toLocaleString() : ''
    model.channel = response.channel_name || ''
    model.status = response.status_name || ''
    model.priority = response.priority?.name || 'Sin prioridad'
    model.sla_target = 'Respond < 2h · Resolve < 24h'
    model.next_action = 'Customer validation'
    model.agent_name = response.agent_name || 'Sin asignar'

    model.user = {
      username: response.cliente_nombre?.split(' ')[0] || 'Usuario',
      nombre: response.cliente_nombre || 'Sin nombre',
      email: 'email@ejemplo.com'
    }

    model.meta = {
      category: response.consulta_nombre || 'Sin categoría',
      assigned_to: response.agent?.user?.nombre || 'Sin asignar',
      updated_at: response.updated_at ? new Date(response.updated_at).toLocaleString() : ''
    }

    model.subConsulta = response.sub_consulta_nombre || null

    model.items = [{
      id: 1,
      title: response.title || '',
      subtitle: response.description || '',
      tags: response.tags || [],
      effort: '—',
      thumb: 'https://dummyimage.com/80x80/eee/aaa.png&text=TKT'
    }]

    model.timeline = response.historial || []
    /* if (response.estado_nombre) {
      model.timeline.unshift({
        estado_nombre: 'Estado actual',
        descripcion: `Estado: ${response.estado_nombre}`,
        fecha_cambio: response.fecha_cambio ? new Date(response.fecha_cambio).toLocaleString() : new Date().toLocaleString(),
        variant: response.estado_nombre === 'Nuevo' ? 'primary' : 'info'
      })
    }
    if (response.priority?.name) {
      model.timeline.unshift({
        estado_nombre: 'Prioridad asignada',
        descripcion: `Prioridad: ${response.priority.name}`,
        fecha_cambio: new Date().toLocaleString(),
        variant: 'warning'
      })
    } */
  } catch (error) {
    console.error('Error loading ticket data:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTicketData()
})

const goBack = () => router.push({ name: 'tickets-agente' })
/* const onAddItem = () => alert('Action: add item / note') */
const onDownload = () => alert('Action: download (invoice / log)')
</script>

<style scoped>
/* ======== Reset visual y variables simples (estilo similar a la imagen) ======== */
.detail-page-wrapper{
  --bg-page: #f6f7fb;
  --card-bg: #ffffff;
  --text-900: #1f2937;
  --text-700: #374151;
  --text-600: #4b5563;
  --text-500: #6b7280;
  --text-400: #9ca3af;
  --line: #e5e7eb;
  --primary: #2563eb;     /* azul para iconos/botones secundarios */
  --success: #22c55e;     /* verde badges/acentos */
  --warning: #f59e0b;
  --info: #0ea5e9;
  --muted: #f9fafb;
  --radius: 12px;
}

/* Página */
.detail-page-wrapper {
  min-height: 100vh;
  background: var(--bg-page);
  padding-bottom: 2rem;
}

/* Header */
.header-section {
  padding: 1rem;
  margin-bottom: 1rem;
}
.btn-back {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .3rem .4rem;
  background: var(--warning);
  color: #fff;
  border: 1px solid var(--warning);
  border-radius: 10px;
  font-size: 1rem;

}
.btn-back i { font-size: 1rem; }

/* Tarjetas */
.modern-card {
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}
.ticket-header-card { overflow: hidden; }

/* Encabezado de la tarjeta principal (plano, sin gradientes) */
.card-gradient-header {
  background: var(--muted);
  border-bottom: 1px solid var(--line);
  padding: 1rem 1.25rem;
}
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.ticket-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text-900);
  margin: 0;
}
.ticket-meta {
  margin: .25rem 0 0;
  color: var(--text-500);
  font-size: .9rem;
  display: flex;
  align-items: center;
  gap: .4rem;
}
.ticket-meta .separator { opacity: .6; }

/* Contenido en grid (secciones tipo “cards” internas) */
.content-grid {
  padding: 1rem 1.25rem 1.25rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}
.info-box {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 1rem;
}
.category-box { border-left: 4px solid var(--primary); }
.subcategory-box { border-left: 4px solid var(--info); }
.description-box { grid-column: 1 / -1; border-left: 4px solid var(--success); }

.box-header {
  display: flex;
  align-items: center;
  gap: .5rem;
  color: var(--text-700);
  font-weight: 700;
  margin-bottom: .5rem;
  font-size: .95rem;
}
.box-header i { color: var(--text-500); }
.box-content {
  margin: 0;
  color: var(--text-600);
  line-height: 1.5;
  font-size: .95rem;
}

/* Tags */
.tags-section { grid-column: 1 / -1; }
.tags-container { display: flex; flex-wrap: wrap; gap: .5rem; }
.tag-badge {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
  padding: .3rem .7rem;
  border-radius: 999px;
  font-size: .8rem;
  font-weight: 600;
}

/* Botones secundarios dentro de tarjetas */
.btn-action {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: .55rem .9rem;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--text-700);
  font-weight: 600;
  font-size: .9rem;
}
.btn-add {
  background: #10b981;
  border-color: #10b981;
  color: #fff;
}
.btn-download {
  background: #f3f4f6;
}

/* Header de tarjetas secundarias (summary/info) */
.card-header-modern {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--line);
  background: #fff;
}
.card-title-modern {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-700);
  display: flex;
  align-items: center;
  gap: .5rem;
}
.card-title-modern i { color: var(--text-400); }

/* Badges de estado (simples) */
.status-badge {
  padding: .35rem .7rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: .75rem;
  text-transform: uppercase;
  letter-spacing: .3px;
  border: 1px solid var(--line);
  background: #f9fafb;
  color: var(--text-600);
}
.badge-success { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
.badge-warning { background: #fffbeb; color: #92400e; border-color: #fde68a; }
.badge-primary { background: #eff6ff; color: #1e40af; border-color: #bfdbfe; }
.badge-info    { background: #e0f2fe; color: #0c4a6e; border-color: #bae6fd; }
.badge-secondary { background: #f3f4f6; color: #374151; border-color: #e5e7eb; }
.badge-light { background: #f9fafb; color: #6b7280; }

/* Timeline */
.timeline-wrapper { padding: 1rem 1.25rem 1.25rem; }
.timeline-item-modern {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  position: relative;
}
.timeline-item-modern + .timeline-item-modern { border-top: 1px dashed var(--line); }
.timeline-indicator {
  position: relative;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.timeline-point-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #d1d5db;
  background: #fff;
  color: var(--primary);
  font-size: 1.1rem;
}
.timeline-point-circle.success { border-color: #86efac; color: #16a34a; }
.timeline-point-circle.danger  { border-color: #fecaca; color: #b91c1c; }
.timeline-point-circle.primary { border-color: #bfdbfe; color: #1d4ed8; }
.timeline-point-circle.info    { border-color: #bae6fd; color: #0284c7; }
.timeline-point-circle.warning { border-color: #fde68a; color: #d97706; }
.timeline-point-circle.secondary { border-color: #e5e7eb; color: #6b7280; }

.timeline-line {
  position: absolute;
  left: 50%;
  top: 40px;
  width: 2px;
  height: calc(100% - 40px);
  transform: translateX(-50%);
  background: #e5e7eb;
  display: none; /* línea vertical continua no se usa en este diseño */
}

.timeline-body { flex: 1; }
.timeline-header-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: .5rem;
  margin-bottom: .25rem;
}
.timeline-event-title {
  margin: 0;
  color: var(--text-700);
  font-weight: 700;
  font-size: .95rem;
}
.timeline-event-time {
  color: var(--text-400);
  font-size: .8rem;
  white-space: nowrap;
}
.timeline-event-description {
  color: var(--text-600);
  font-size: .92rem;
  margin: .25rem 0 0;
  line-height: 1.5;
}
.timeline-link { color: #059669; font-weight: 600; text-decoration: none; }
.timeline-tags { display: flex; gap: .4rem; margin-top: .5rem; }
.timeline-tag {
  background: #f3f4f6;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .15rem .5rem;
  font-size: .75rem;
  color: var(--text-600);
}

/* Summary */
.summary-content { padding: 1rem 1.25rem 1.25rem; }
.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .5rem 0;
  font-size: .95rem;
}
.summary-row.total { font-weight: 700; font-size: 1.05rem; }
.summary-row .label { color: var(--text-500); }
.summary-row .value { color: var(--text-700); font-weight: 700; }
.summary-row .value.discount { color: #b91c1c; }
.summary-row .value.priority {
  display: inline-block;
  padding: .2rem .5rem;
  border-radius: 8px;
  border: 1px solid var(--line);
  font-size: .8rem;
}
.priority-high   { background: #fee2e2; color: #991b1b; border-color: #fecaca; }
.priority-medium { background: #fff7ed; color: #9a3412; border-color: #fed7aa; }
.priority-low    { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
.summary-row .value.action {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e40af;
  padding: .2rem .5rem;
  border-radius: 8px;
}
.summary-row .value.total-value {
  color: var(--text-900);
}

.divider {
  height: 1px;
  background: var(--line);
  margin: .75rem 0;
}

/* Info list derecha */
.info-list { list-style: none; padding: 1rem 1.25rem 1.25rem; margin: 0; }
.info-item {
  display: flex;
  gap: .8rem;
  padding: .75rem 0;
  border-bottom: 1px solid var(--line);
}
.info-item:last-child { border-bottom: 0; }
.info-icon {
  display: grid;
  place-items: center;
  width: 36px; height: 36px;
  border-radius: 8px;
  background: #f3f4f6;
  color: var(--text-600);
  font-size: 1rem;
}
.info-content { display: flex; flex-direction: column; }
.info-label {
  font-size: .75rem;
  color: var(--text-400);
  text-transform: uppercase;
  letter-spacing: .4px;
  font-weight: 700;
  margin-bottom: .1rem;
}
.info-value { color: var(--text-700); font-weight: 600; font-size: .95rem; }
.info-value.link { color: #1d4ed8; text-decoration: none; }

/* Skeleton */
.skeleton-card {
  padding: 16px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
}
.skeleton-line {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: loading 1.2s infinite;
  border-radius: 6px;
  margin-bottom: 10px;
}
.skeleton-title { height: 20px; width: 50%; }
.skeleton-subtitle { height: 16px; width: 35%; }
.skeleton-text { height: 14px; width: 100%; }
@keyframes loading { 0% {background-position: 200% 0;} 100% {background-position: -200% 0;} }

/* Responsivo */
@media (max-width: 991px) {
  .content-grid { grid-template-columns: 1fr; }
  .header-content { flex-direction: column; align-items: flex-start; }
  .ticket-title { font-size: 1.15rem; }
}
@media (max-width: 576px) {
  .summary-content, .info-list, .content-grid, .timeline-wrapper { padding: .85rem 1rem; }
}
</style>
