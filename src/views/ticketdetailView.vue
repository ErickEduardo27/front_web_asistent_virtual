<template>
    <div class="container-fluid g-4">
      <!-- Back Button Header -->
      <div class="row mb-3">
        <div class="col-12">
          <button class="btn btn-outline-secondary btn-sm" @click="goBack">
            <i class="bi bi-arrow-left me-2"></i>
            Volver a Tickets
          </button>
        </div>
      </div>
      
      <div class="row g-4">
        <!-- LEFT: Items / Afectaciones del ticket -->
        <div class="col-12 col-lg-8">
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between mb-1">
                <div>
                  <h5 class="mb-0">
                    {{ isTicket ? `Ticket #${model.code}` : `Ticket #` }}
                  </h5>
                  <small class="text-muted">
                    {{ model.created_at }} ·
                    <span v-if="isTicket"> {{ model.channel }} </span>
                    <span v-else>  draft orders </span>
                  </small>
                </div>
  
                <button class="btn btn-success btn-sm" @click="onAddItem">
                  <i class="bi bi-plus-lg me-1"></i>
                  {{ isTicket ? 'Add Note/Item' : 'Add Item' }}
                </button>
              </div>
  
              <!-- Skeleton Loading -->
              <div v-if="loading" class="mt-3">
                <div class="skeleton-card">
                  <div class="skeleton-line skeleton-title"></div>
                  <div class="skeleton-line skeleton-subtitle"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text-short"></div>
                </div>
              </div>

              <!-- Ticket Content -->
              <div v-else class="mt-3">
                <!-- Consulta Nombre -->
                <div v-if="model.meta?.category" class="mb-4">
                  <h6 class="text-primary mb-2">
                    <i class="bi bi-question-circle me-2"></i>
                    Consulta
                  </h6>
                  <div class="p-3 bg-light rounded">
                    <span class="fw-semibold">{{ model.meta.category }}</span>
                  </div>
                </div>

                <!-- Sub Consulta Nombre -->
                <div v-if="model.subConsulta" class="mb-4">
                  <h6 class="text-info mb-2">
                    <i class="bi bi-list-ul me-2"></i>
                    Sub-consulta
                  </h6>
                  <div class="p-3 bg-light rounded">
                    <span class="fw-semibold">{{ model.subConsulta }}</span>
                  </div>
                </div>

                <!-- Description -->
                <div v-if="model.items?.[0]?.subtitle" class="mb-4">
                  <h6 class="text-secondary mb-2">
                    <i class="bi bi-file-text me-2"></i>
                    Descripción
                  </h6>
                  <div class="p-3 bg-light rounded">
                    <p class="mb-0 text-muted">{{ model.items[0].subtitle }}</p>
                          </div>
                        </div>

                <!-- Tags -->
                <div v-if="model.items?.[0]?.tags?.length" class="mb-4">
                  <h6 class="text-warning mb-2">
                    <i class="bi bi-tags me-2"></i>
                    Tags
                  </h6>
                  <div class="d-flex flex-wrap gap-2">
                    <span v-for="tag in model.items[0].tags" :key="tag" class="badge bg-warning text-dark">
                      {{ tag }}
                    </span>
                  </div>
                </div>
              </div>
  
            </div>
          </div>
  
          <!-- Timeline (reemplaza Bought - Awaiting Delivery) -->
          <div class="card mt-4">
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between">
                <h6 class="mb-0">Historial de estado del ticket</h6>
                <button class="btn btn-outline-secondary btn-sm" @click="onDownload">
                  <i class="bi bi-download me-1"></i> {{ isTicket ? 'Download Log' : 'Download Invoice' }}
                </button>
              </div>
              <div v-if="loading" class="mt-3">
                <div class="skeleton-card">
                  <div class="skeleton-line skeleton-title"></div>
                  <div class="skeleton-line skeleton-subtitle"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text-short"></div>
                </div>
              </div>
              <div v-else class="mt-3">
                <div class="timeline">
                  <div v-for="(ev, idx) in model.timeline" :key="idx" class="timeline-item">
                    <div class="timeline-point" :class="ev.variant"></div>
                    <div class="timeline-content">
                      <div class="d-flex justify-content-between">
                        <div class="fw-semibold">
                          {{ ev.estado_nombre }}
                          <span v-if="ev.labels?.length" class="ms-2">
                            <span v-for="lab in ev.labels" :key="lab" class="badge bg-light text-dark me-1">{{ lab }}</span>
                          </span>
                        </div>
                        <small class="text-muted">{{ new Date(ev.fecha_cambio).toLocaleString() }}</small>
                      </div>
                      <div class="text-muted small mt-1">
                        {{ ev.descripcion }}
                        <a v-if="ev.more" href="#" class="ms-1">[more info]</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
            </div>
          </div>
  
        </div>
  
        <!-- RIGHT: Summary / Meta -->
        <div class="col-12 col-lg-4">
  
          <!-- Order/Ticket Summary -->
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between">
                <h6 class="mb-0">{{ isTicket ? 'Ticket Resumen' : 'Order Summary' }}</h6>
                <span
                  class="badge"
                  :class="statusBadgeClass(model.status)"
                >
                  {{ model.status }}
                </span>
              </div>
              <div v-if="loading" class="mt-3">
                <div class="skeleton-card">
                  <div class="skeleton-line skeleton-title"></div>
                  <div class="skeleton-line skeleton-subtitle"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text-short"></div>
                </div>
              </div> 
              <div class="mt-3" v-else-if="!isTicket">
                <div class="d-flex justify-content-between mb-2">
                  <span>Items subtotal :</span>
                  <span class="fw-semibold">{{ currency(itemsSubtotal) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Discount :</span>
                  <span class="text-danger">-{{ currency(model.summary.discount) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Tax :</span>
                  <span>{{ currency(model.summary.tax) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Subtotal :</span>
                  <span class="fw-semibold">{{ currency(itemsSubtotal - model.summary.discount + model.summary.tax) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Shipping Cost :</span>
                  <span>{{ currency(model.summary.shipping) }}</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between">
                  <span class="fw-bold">Total :</span>
                  <span class="fs-5 fw-bold">{{ currency(grandTotal) }}</span>
                </div>
              </div>
  
              <div class="mt-3" v-else>
                <div class="d-flex justify-content-between mb-2">
                  <span>Priority :</span>
                  <span class="fw-semibold">{{ model.priority }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>SLA :</span>
                  <span>{{ model.sla_target }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Channel :</span>
                  <span>{{ model.channel }}</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between">
                  <span class="fw-bold">Next action :</span>
                  <span class="fw-bold">{{ model.next_action }}</span>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Order/Ticket Information -->
          <div class="card mt-4">
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between">
                <h6 class="mb-0">{{ isTicket ? 'Información del solicitante' : 'Order Information' }}</h6>
                <button class="btn btn-link btn-sm text-decoration-none" @click="onEdit"><i class="bi bi-pencil"></i> Edit</button>
              </div>
              <div v-if="loading" class="mt-3">
                <div class="skeleton-card">
                  <div class="skeleton-line skeleton-title"></div>
                  <div class="skeleton-line skeleton-subtitle"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text"></div>
                  <div class="skeleton-line skeleton-text-short"></div>
                </div>
              </div>
              <ul v-else class="list-unstyled mt-3 mb-0 small">
                <li class="mb-2 d-flex align-items-center gap-2">
                  <i class="bi bi-person-circle"></i>
                  <span class="text-muted">Username :</span>
                  <span class="ms-1 fw-semibold">@{{ model.user?.username || 'Usuario' }}</span>
                </li>
                <li class="mb-2 d-flex align-items-center gap-2">
                  <i class="bi bi-card-text"></i>
                  <span class="text-muted">Full Name :</span>
                  <span class="ms-1 fw-semibold">{{ model.user?.nombre || 'Sin nombre' }}</span>
                </li>
                <li class="mb-2 d-flex align-items-center gap-2">
                  <i class="bi bi-envelope"></i>
                  <span class="text-muted">Email :</span>
                  <a href="#" class="ms-1">{{ model.user?.email || 'Sin email' }}</a>
                </li>
  
                <template v-if="!isTicket">
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-cash-coin"></i>
                    <span class="text-muted">Total Payment :</span>
                    <span class="ms-1 fw-semibold">
                      {{ currency(model.summary.paid_total) }}
                      <small class="text-muted">({{ currency(model.summary.shipping) }} for transportation)</small>
                    </span>
                  </li>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-calendar2"></i>
                    <span class="text-muted">Order Date :</span>
                    <span class="ms-1">{{ model.order_date }}</span>
                  </li>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-truck"></i>
                    <span class="text-muted">Delivery Date :</span>
                    <span class="ms-1">{{ model.delivery_date }}</span>
                  </li>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-building"></i>
                    <span class="text-muted">Courier :</span>
                    <span class="ms-1">{{ model.courier }}</span>
                  </li>
                  <li class="mb-2 d-flex align-items-start gap-2">
                    <i class="bi bi-geo-alt"></i>
                    <div>
                      <span class="text-muted">Address :</span>
                      <div>{{ model.address.line }}</div>
                    </div>
                  </li>
                </template>
  
                <template v-else>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-hash"></i>
                    <span class="text-muted">Category :</span>
                    <span class="ms-1">{{ model.meta?.category || 'Sin categoría' }}</span>
                  </li>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-people"></i>
                    <span class="text-muted">Assigned To :</span>
                    <span class="ms-1">{{ model.meta?.assigned_to || 'Sin asignar' }}</span>
                  </li>
                  <li class="mb-2 d-flex align-items-center gap-2">
                    <i class="bi bi-clock-history"></i>
                    <span class="text-muted">Last Update :</span>
                    <span class="ms-1">{{ model.meta?.updated_at || 'Sin actualización' }}</span>
                  </li>
                </template>
              </ul>
            </div>
          </div>
  
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
import { computed, reactive, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ticketService } from '@/services'
  
  /**
   * Cambia a "ticket" para ver el contexto de ticket.
   * Valores posibles: "order" | "ticket"
   */
  const mode = 'ticket' // <-- 'ticket' para mesa de ayuda
  const isTicket = computed(() => mode === 'ticket')
  
  // Loading state
  const loading = ref(true)
  
  // Get ticket ID from route params
  const route = useRoute()
  const router = useRouter()
  const ticketId = computed(() => route.params.id)
  
  /**
   * Modelo base (puedes bindearlo desde Pinia/props/axios).
   * Incluye ambos contextos para que sea fácil alternar.
   */
  const model = reactive({
    code: '',
    created_at: '',
    channel: '',
    status: '',
    priority: '',
    sla_target: 'Respond < 2h · Resolve < 24h',
    next_action: 'Customer validation',
    items: [],
    summary: {
      discount: 80,
      tax: 180.7,
      shipping: 20,
      paid_total: 2450
    },
    // Datos order
    order_date: '31 Dec 2023',
    delivery_date: '05 Jan 2024',
    courier: 'FedEx Corporation',
    address: {
      line: '718 Bingamon Branch Road, Central Valley, NY 10917'
    },
    // Datos ticket
    meta: {
      category: 'Access / Payroll',
      assigned_to: 'Agent: S. Ponce',
      updated_at: '10 min ago'
    },
    subConsulta: null,
    user: {
      username: 'donFlo',
      name: 'Don Flowers',
      email: 'DonFlowers@jourrapide.com'
    },
    timeline: [],
  })
  
  const itemsSubtotal = computed(() =>
    isTicket.value ? 0 : model.items.reduce((acc, r) => acc + ((r.price || 0) * (r.qty || 0)), 0)
  )
  
  const grandTotal = computed(() =>
    isTicket.value ? 0 : itemsSubtotal.value - (model.summary?.discount || 0) + (model.summary?.tax || 0) + (model.summary?.shipping || 0)
  )
  
  function currency(n) {
    return `$${n.toFixed(2)}`
  }
  
  function statusBadgeClass(status) {
    const map = {
      'Payment pending': 'bg-warning text-dark',
      'Paid': 'bg-success',
      'Open': 'bg-primary',
      'In progress': 'bg-info text-dark',
      'Closed': 'bg-secondary'
    }
    return map[status] || 'bg-light text-dark'
  }
  
  // Load ticket data based on ID
  const loadTicketData = async () => {
    try {
      loading.value = true
      console.log('Loading ticket data for ID:', ticketId.value)
      const response = await ticketService.getById(ticketId.value.toString())
      console.log('Ticket data loaded:', response)
      
      // Map API response to model structure
      model.code = response.number || ''
      model.created_at = response.created_at ? new Date(response.created_at).toLocaleString() : ''
      model.channel = response.channel_name || ''
      model.status = response.status_name || ''
      model.priority = response.priority?.name || 'Sin prioridad'
      model.sla_target = 'Respond < 2h · Resolve < 24h' // You can calculate this based on SLA policy
      model.next_action = 'Customer validation' // You can determine this based on status
      
      // User information
      model.user = {
        username: response.cliente_nombre?.split(' ')[0] || 'Usuario',
        name: response.cliente_nombre || 'Sin nombre',
        email: 'email@ejemplo.com' // You might need to get this from cliente data
      }
      
      // Meta information
      model.meta = {
        category: response.consulta_nombre || 'Sin categoría',
        assigned_to: response.agent?.user?.nombre || 'Sin asignar',
        updated_at: response.updated_at ? new Date(response.updated_at).toLocaleString() : ''
      }
      
      // Sub consulta
      model.subConsulta = response.sub_consulta_nombre || null
      
      // Items (ticket details)
      model.items = [{
        id: 1,
        title: response.title || '',
        subtitle: response.description || '', // This will be the description
        tags: response.tags || [],
        effort: '—',
        thumb: 'https://dummyimage.com/80x80/eee/aaa.png&text=TKT'
      }]
      
      // Timeline
      model.timeline =response.historial
  
      
      // Add more timeline entries based on ticket data
      if (response.updated_at && response.created_at && response.updated_at !== response.created_at) {
        model.timeline.unshift({
          title: 'Ticket actualizado',
          text: 'El ticket ha sido actualizado',
          time_ago: new Date(response.updated_at).toLocaleString(),
          variant: 'secondary',
        })
      }
      
      // Add status information to timeline
      if (response.estado_nombre) {
        model.timeline.unshift({
          title: 'Estado actual',
          text: `Estado: ${response.estado_nombre}`,
          time_ago: 'Actual',
          variant: response.estado_nombre === 'Nuevo' ? 'primary' : 'info',
        })
      }
      
      // Add priority information if available
      if (response.priority?.name) {
        model.timeline.unshift({
          title: 'Prioridad asignada',
          text: `Prioridad: ${response.priority.name}`,
          time_ago: 'Asignada',
          variant: 'warning',
        })
      }
      
    } catch (error) {
      console.error('Error loading ticket data:', error)
    } finally {
      loading.value = false
    }
  }

  // Load data when component mounts
  onMounted(() => {
    try {
      loadTicketData()
    } catch (error) {
      console.error('Error in component setup:', error)
      loading.value = false
    }
  })

  // Navigation functions
  const goBack = () => {
    router.push({ name: 'tickets' })
  }
  
  // Stub actions
  const onAddItem = () => alert('Action: add item / note')
  const onDownload = () => alert('Action: download (invoice / log)')
  const onEdit = () => alert('Action: edit right panel info')
  </script>
  
  <style scoped>
  .table th { font-weight: 600; }
  .timeline {
    position: relative;
    padding-left: 1.75rem;
  }
  .timeline::before {
    content: "";
    position: absolute;
    left: 14px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--bs-border-color, #e9ecef);
  }
  .timeline-item {
    position: relative;
    padding-bottom: 1.25rem;
  }
  .timeline-point {
    position: absolute;
    left: -21px;
    width: 16px;
    height: 16px;
    border-radius: 999px;
    border: 2px solid #fff;
    box-shadow: 0 0 0 2px var(--bs-border-color, #e9ecef);
    background: #adb5bd;
  }
  .timeline-point.success { background: #20c997; }
  .timeline-point.danger { background: #dc3545; }
  .timeline-point.primary { background: #0d6efd; }
  .timeline-point.secondary { background: #6c757d; }
  .timeline-content { margin-left: .75rem; }

  /* Skeleton Loading Styles */
  .skeleton-card {
    padding: 20px;
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }

  .skeleton-line {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 12px;
  }

  .skeleton-title {
    height: 24px;
    width: 60%;
    margin-bottom: 16px;
  }

  .skeleton-subtitle {
    height: 20px;
    width: 40%;
    margin-bottom: 16px;
  }

  .skeleton-text {
    height: 16px;
    width: 100%;
    margin-bottom: 8px;
  }

  .skeleton-text-short {
    height: 16px;
    width: 70%;
    margin-bottom: 8px;
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
  </style>