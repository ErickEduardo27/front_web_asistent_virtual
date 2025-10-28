<!-- <template>

  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Bandejas de Ticketsss</h1>
          <button class="btn btn-primary">
            <i class="bi bi-plus-circle me-2"></i>
            Nuevo Ticket
          </button>
        </div>

        <div class="card">
          <div class="card-body">
            <div class="row">
              <div class="col-md-4">
                <div class="card border-primary">
                  <div class="card-body text-center">
                    <i class="bi bi-inbox display-4 text-primary mb-3"></i>
                    <h5>Pendientes</h5>
                    <h2 class="text-primary">24</h2>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="card border-warning">
                  <div class="card-body text-center">
                    <i class="bi bi-clock display-4 text-warning mb-3"></i>
                    <h5>En Proceso</h5>
                    <h2 class="text-warning">12</h2>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="card border-success">
                  <div class="card-body text-center">
                    <i class="bi bi-check-circle display-4 text-success mb-3"></i>
                    <h5>Resueltos</h5>
                    <h2 class="text-success">156</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Component logic here
</script>

<style scoped>
.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
 -->


 <template>
  <section class="tickets-wrap">
    <!-- Header controls -->
    <header class="header">
      <h2>Tickets</h2>
      <div class="ws-status" :class="connectionStatus">
        <span class="ws-indicator"></span>
        <span class="ws-text">{{ connectionStatus === 'connected' ? 'Conectado' : connectionStatus === 'connecting' ? 'Conectando...' : 'Desconectado' }}</span>
        <span class="ws-text">{{ connectionStatus}}</span>
      </div>
      <div class="header__right">
        <label class="per-page">
          <select v-model.number="pageSize">
            <option :value="10">10</option>
            <option :value="25">25</option>
            <option :value="50">50</option>
          </select>
          registros por página
        </label>

        <div class="filters">
          <select v-model="filters.status" class="chip-select">
            <option value="">Todos los estados</option>
            <option value="Nuevo">Nuevo</option>
            <option value="En proceso">En proceso</option>
            <option value="Resuelto">Resuelto</option>
            <option value="Cerrado">Cerrado</option>
            <option value="Cancelado">Cancelado</option>
          </select>
          <select v-model="filters.priority" class="chip-select">
            <option :value="0">Todas las prioridades</option>
            <option :value="1">Baja</option>
            <option :value="2">Media</option>
            <option :value="3">Alta</option>
            <option :value="4">Urgente</option>
          </select>
          <select v-model="filters.channel" class="chip-select">
            <option value="">Todos los canales</option>
            <option value="Web">Web</option>
            <option value="Email">Email</option>
            <option value="Chat">Chat</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>
        </div>

        <div class="search">
          <input v-model="q" placeholder="Buscar numero, consulta, solicitante..." />
        </div>
        <button class="btn solid" @click="openCreateModal">Nuevo Ticket</button>
      </div>
    </header>

    <!-- Table -->
    <div class="card">
      <div class="table-wrap">
        <!-- Skeleton Loading -->
        <div v-if="loading" class="skeleton-table">
          <div class="skeleton-header">
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
            <div class="skeleton-line skeleton-th"></div>
          </div>
          <div class="skeleton-body">
            <div v-for="i in 5" :key="i" class="skeleton-row">
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
              <div class="skeleton-line skeleton-td"></div>
            </div>
          </div>
        </div>

        <!-- Actual Table -->
        <table v-else>
          <thead>
            <tr>
              <!--<th class="w-24"><input type="checkbox" v-model="masterChecked" @change="toggleAll"/></th>-->
              <th class="sortable" @click="sortBy('id')">Número <SortArrow :dir="sort.key==='id'?sort.dir:undefined"/></th>
              <th class="sortable" @click="sortBy('title')">Consulta <SortArrow :dir="sort.key==='title'?sort.dir:undefined"/></th>
              <th>Solicitante</th>
              <th>Agente</th>
              <th class="sortable" @click="sortBy('priority')">Prioridad <SortArrow :dir="sort.key==='priority'?sort.dir:undefined"/></th>
              <th class="sortable" @click="sortBy('status')">Estado <SortArrow :dir="sort.key==='status'?sort.dir:undefined"/></th>
              <th>Canal</th>
              <th class="sortable" @click="sortBy('created_at')">Creado <SortArrow :dir="sort.key==='created_at'?sort.dir:undefined"/></th>
              <th class="sortable" @click="sortBy('resolve_due_at')">SLA <SortArrow :dir="sort.key==='resolve_due_at'?sort.dir:undefined"/></th>
             <!-- <th>Tags</th>-->
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in paged" :key="row.id">
              <!-- <td><input type="checkbox" v-model="checked" :value="row.id"/></td> -->
              <td class="mono">#{{ row.number }}</td>
              <td>
                <div class="subject">
                  <span class="ellipsis" :title="row.title">{{ row.title }}</span>
                </div>
              </td>
              <td>
                <div class="cell-user">{{ row.cliente_nombre || 'Sin solicitante' }}</div>
              </td>
              <td>
                <div class="cell-user">{{ row.agent_name || 'Sin asignar' }}</div>
              </td>
              <td><span class="pill" :class="priorityClass(row.priority?.name || '')">{{ row.priority?.name || 'Sin prioridad' }}</span></td>
              <td><span class="pill status" :class="statusClass(row.status_name || '')">{{ row.status_name || 'Sin estado' }}</span></td>
              <td class="muted">{{ row.channel_name || 'Sin canal' }}</td>
              <td class="muted">{{ fmt(new Date(row.created_at).getTime()) }}</td>
              <td :class="{muted: !isOverdue(new Date(row.resolve_due_at || row.created_at).getTime())}"><span :class="['pill','sla', {overdue:isOverdue(new Date(row.resolve_due_at || row.created_at).getTime())}]">{{ ago(new Date(row.resolve_due_at || row.created_at).getTime()) }}</span></td>
              <!-- <td>
                <div class="tags">
                  <span v-for="t in row.tags" :key="t" class="tag">{{ t }}</span>
                </div>
              </td> -->
              <td class="actions">
                <button class="icon" title="Ver detalles del ticket" @click="view(row)">🔍</button>
                <button class="icon" title="Editar ticket" @click="edit(row)">✏️</button>
                <button class="icon" title="Asignar ticket" @click="assign(row)">👤</button>
                <!-- <button class="icon danger" title="Cancelar ticket" @click="remove(row)">🗑</button> -->
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <footer class="table-footer">
        <div class="muted">Showing {{ startIndex+1 }} to {{ Math.min(startIndex+pageSize, filtered.length) }} of {{ filtered.length }} tickets</div>
        <nav class="pagination">
          <button class="page" :disabled="page===1" @click="page=1">1</button>
          <button class="page" :class="{active: page===2}" :disabled="totalPages<2" @click="page=2">2</button>
          <button class="page next" :disabled="page===totalPages" @click="page=Math.min(totalPages, page+1)">›</button>
        </nav>
      </footer>
    </div>

    <!-- Modal para crear ticket -->
    <Teleport to="body">
      <TicketCreateModal
        :is-open="showCreateModal"
        @close="showCreateModal = false"
        @created="onTicketCreated"
      />
    </Teleport>

    <!-- Modal para editar ticket -->
    <Teleport to="body">
      <TicketEditModal
        :is-open="showEditModal"
        :ticket="selectedTicket"
        @close="closeEditModal"
        @updated="onTicketUpdated"
      />
    </Teleport>

    <!-- Modal para asignar ticket -->
    <Teleport to="body">
      <TicketAssignModal
        :is-open="showAssignModal"
        :ticket="selectedTicket"
        @close="closeAssignModal"
        @assigned="onTicketAssigned"
      />
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, defineComponent, h, onMounted, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ticketService } from '@/services'
import type { Ticket } from '@/types/tickets'
import TicketCreateModal from '@/components/modals/TicketCreateModal.vue'
import TicketEditModal from '@/components/modals/TicketEditModal.vue'
import TicketAssignModal from '@/components/modals/TicketAssignModal.vue'
import { useWebSocket } from '@/composables/useWebSocket'
import { API_CONFIG } from '@/config/api'
/* Tiny presentational bits */
const SortArrow = defineComponent({
  props: { dir: String as ()=>'asc'|'desc'|undefined },
  setup(p: { dir?: 'asc'|'desc' }){
    return () => h('span', {
      class: p.dir ? ['sort', p.dir] : 'sort neutral'
    })
  }
})

/* Real data from API */
const rows = ref<Ticket[]>([])
const loading = ref(true)
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showAssignModal = ref(false)
const selectedTicket = ref<Ticket | null>(null)

/* Controls */
const q = ref('')
const page = ref(1)
const pageSize = ref(10)
const sort = ref<{key: keyof Ticket, dir:'asc'|'desc'}>({key:'created_at', dir:'desc'})
/* const checked = ref<number[]>([])
const masterChecked = ref(false) */
const filters = ref({ status: '', priority: 0, channel: '' })

/* Computed */
const filtered = computed(()=>{
  // Since we're using server-side filtering, we just need to sort the results
  const list = [...rows.value]
  list.sort((a,b)=>{
    const k = sort.value.key
    const av = a[k] as string | number | Date; const bv = b[k] as string | number | Date
    if (av === undefined || bv === undefined) return 0
    return sort.value.dir==='asc' ? (av>bv?1:av<bv?-1:0) : (av<bv?1:av>bv?-1:0)
  })
  return list
})
const totalPages = computed(()=> Math.max(1, Math.ceil(filtered.value.length / pageSize.value)))
const startIndex = computed(()=> (page.value-1)*pageSize.value)
const paged = computed(()=> filtered.value.slice(startIndex.value, startIndex.value + pageSize.value))

/* Methods */
function sortBy(k: keyof Ticket){
  if (sort.value.key===k) {
    sort.value.dir = sort.value.dir==='asc'?'desc':'asc'
  } else {
    sort.value={key:k, dir:'asc'}
  }
}
/* function toggleAll(){ checked.value = masterChecked.value ? paged.value.map((r: any)=>r.id) : [] } */
function priorityClass(p:string){ return p.toLowerCase() }
function statusClass(s:string){ return s.toLowerCase() }
function isOverdue(ts:number){ return ts < Date.now() }
function fmt(ts:number){ return new Date(ts).toLocaleString() }
function ago(ts:number){
  const diff = Math.round((ts - Date.now())/60000)
  if (diff>=60) return Math.round(diff/60)+"h"
  if (diff<=-60) return Math.round(diff/60)+"h overdue"
  return (diff>=0?diff:Math.abs(diff)+"m overdue")+ (typeof diff==='number' && diff>=0?"":"")
}
// Router
const router = useRouter()

// WebSocket connection
const {
  connectionStatus,
  lastMessage,
  connect: connectWs,
  disconnect: disconnectWs
} = useWebSocket(API_CONFIG.WS_ENDPOINTS.TICKETS)

// Load tickets from API
const loadTickets = async () => {
  loading.value = true
  try {
    const response = await ticketService.getAll({
      page: page.value,
      page_size: pageSize.value,
      search: q.value.trim() || undefined,
      status_name: filters.value.status || undefined,
      priority: filters.value.priority || undefined,
      channel_name: filters.value.channel || undefined
    })
    rows.value = response.results
  } catch (error) {
    console.error('Error cargando tickets:', error)
    // Fallback to mock data if API fails
    rows.value = [] as Ticket[]
  } finally {
    loading.value = false
  }
}

// Actions
function view(r: Ticket) {
  router.push({ name: 'ticket-detail', params: { id: r.id } })
}

function edit(r: Ticket) {
  selectedTicket.value = r
  showEditModal.value = true
}

function assign(r: Ticket) {
  selectedTicket.value = r
  showAssignModal.value = true
}

// Cancel ticket function (commented out as it's not currently used)
// const cancelTicket = async (ticketId: number) => {
//   try {
//     await ticketService.cancel(ticketId.toString())
//     // Recargar la lista de tickets
//     loadTickets()
//     alert('Ticket cancelado exitosamente')
//   } catch (error) {
//     console.error('Error cancelando ticket:', error)
//     alert('Error al cancelar el ticket. Inténtalo de nuevo.')
//   }
// }

// Abrir modal de creación
const openCreateModal = () => {
  showCreateModal.value = true
}

// Manejar ticket creado
const onTicketCreated = () => {
  // Recargar la lista de tickets
  loadTickets()
  // Cerrar el modal
  showCreateModal.value = false
}

// Manejar ticket editado
const onTicketUpdated = () => {
  // Recargar la lista de tickets
  loadTickets()
  // Cerrar el modal
  showEditModal.value = false
  selectedTicket.value = null
}

// Manejar ticket asignado
const onTicketAssigned = () => {
  // Recargar la lista de tickets
  loadTickets()
  // Cerrar el modal
  showAssignModal.value = false
  selectedTicket.value = null
}

// Cerrar modales
const closeEditModal = () => {
  showEditModal.value = false
  selectedTicket.value = null
}

const closeAssignModal = () => {
  showAssignModal.value = false
  selectedTicket.value = null
}

// Watch for changes to reload data
const reloadData = () => {
  page.value = 1
  loadTickets()
}

// Watch for search and filter changes
watch([q, filters], () => {
  reloadData()
}, { deep: true })

// WebSocket message handling
watch(lastMessage, (message) => {
  if (!message) return

  console.log('WebSocket message received:', message)

  if (message.type === 'tickets_list') {
    // Lista actualizada de tickets
    console.log('Tickets actualizados:', message.tickets)
    if (message.tickets) {
      rows.value = message.tickets
    }
  } else if (message.type === 'ticket_update') {
    // Notificación de cambio de estado
    console.log('Actualización de ticket:', message.message)
    // Recargar la lista de tickets para obtener los cambios
    loadTickets()
  } else if (message.type === 'ticket_created') {
    // Nuevo ticket creado
    console.log('Nuevo ticket creado:', message.data)
    loadTickets()
  } else if (message.type === 'ticket_assigned') {
    // Ticket asignado
    console.log('Ticket asignado:', message.data)
    loadTickets()
  }
})

// WebSocket connection management
onMounted(() => {
  loadTickets()
  // Connect to WebSocket
  connectWs()
})

onUnmounted(() => {
  // Disconnect WebSocket when component is unmounted
  disconnectWs()
})
</script>

<style scoped>
*{box-sizing:border-box}
.tickets-wrap{padding:16px}
.header{display:flex; align-items:center; gap:12px; margin-bottom:12px}
.header h2{font-size:20px; font-weight:700; color:#111827}
.ws-status{display:flex; align-items:center; gap:6px; padding:4px 8px; border-radius:6px; font-size:12px; font-weight:600}
.ws-status.connected{background:#eefdf4; color:#16a34a; border:1px solid #d1fae5}
.ws-status.connecting{background:#fffbeb; color:#d97706; border:1px solid #fef3c7}
.ws-status.disconnected{background:#fff1f2; color:#e11d48; border:1px solid #ffe4e6}
.ws-indicator{width:8px; height:8px; border-radius:50%; background:currentColor}
.header__right{display:flex; align-items:center; gap:10px; margin-left:auto}
.per-page{display:flex; align-items:center; gap:8px; color:#6b7280; font-size:12px}
.per-page select{border:1px solid #e5e7eb; background:#fff; border-radius:6px; padding:5px 8px; font-size:12px}
.filters{display:flex; align-items:center; gap:8px}
.chip-select{border:1px solid #e5e7eb; background:#fff; border-radius:6px; padding:5px 10px; font-weight:600; color:#475569; font-size:12px}
.search input{border:1px solid #e5e7eb; border-radius:6px; padding:6px 10px; width:240px; font-size:12px}
.btn{display:inline-flex; align-items:center; gap:6px; border-radius:6px; padding:6px 12px; font-weight:700; cursor:pointer; border:1px solid #e5e7eb; font-size:12px}
.btn.solid{background:#22c55e; color:#fff; border-color:#22c55e}

.card{background:#fff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden}
.table-wrap{overflow:auto}

/* Table */
table{width:100%; border-collapse:separate; border-spacing:0}
thead th{background:#f9fbfd; color:#6b7280; font-weight:700; font-size:13px; text-align:left; padding:14px 16px; border-bottom:1px solid #e5e7eb; position:sticky; top:0}
th.w-24{width:24px}
.sortable{cursor:pointer}
.sort{display:inline-block; width:10px; height:10px; margin-left:6px; position:relative}
.sort::before,.sort::after{content:''; position:absolute; left:3px; border-left:4px solid transparent; border-right:4px solid transparent}
.sort.neutral::before{border-top:6px solid #cbd5e1; top:0}
.sort.neutral::after{border-bottom:6px solid #cbd5e1; bottom:0}
.sort.asc::before{border-top:6px solid #22c55e; top:0}
.sort.desc::after{border-bottom:6px solid #22c55e; bottom:0}
tbody td{padding:10px 16px; border-bottom:1px solid #e5e7eb; font-size:14px; color:#111827; vertical-align:middle; text-wrap-mode: nowrap;}
.mono{font-variant-numeric: tabular-nums; color:#374151}
.subject{display:flex; align-items:center; gap:6px}
.ellipsis{display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; line-clamp:1}
.att{opacity:.7}
.cell-user{display:flex; align-items:center; gap:10px; color:#111827}
.avatar{width:28px; height:28px; border-radius:50%; background:#e5e7eb; display:grid; place-items:center; font-weight:700; color:#374151; overflow:hidden}
.avatar img{width:100%; height:100%; object-fit:cover}

.pill{display:inline-flex; align-items:center; padding:6px 10px; border-radius:999px; font-size:12px; border:1px solid transparent}
.pill.low{background:#f0fdf4; color:#16a34a; border-color:#dcfce7}
.pill.medium{background:#fffbeb; color:#d97706; border-color:#fef3c7}
.pill.high{background:#fff1f2; color:#e11d48; border-color:#ffe4e6}
.pill.urgent{background:#fee2e2; color:#b91c1c; border-color:#fecaca}
.pill.status.open{background:#e9f2ff; color:#2563eb; border-color:#dbe7ff}
.pill.status.pending{background:#fff7ed; color:#d97706; border-color:#ffedd5}
.pill.status.resolved{background:#eefdf4; color:#16a34a; border-color:#d1fae5}
.pill.status.closed{background:#f4f6fb; color:#6b7280; border-color:#e5e7eb}
.pill.sla{background:#f4f6fb; color:#475569; border-color:#e5e7eb}
.pill.sla.overdue{background:#fff1f2; color:#e11d48; border-color:#ffe4e6;border-radius:999px;}

.tags{display:flex; gap:6px; flex-wrap:wrap}
.tag{background:#f1f5f9; color:#475569; border:1px solid #e2e8f0; border-radius:999px; padding:4px 8px; font-size:12px}

.actions{display:flex; gap:6px; justify-content:flex-end;text-wrap-mode: nowrap;padding:14px 14px;}
.icon{width:26px; height:26px; display:grid; place-items:center; border-radius:4px; border:1px solid #e5e7eb; background:#fff; color:#64748b; cursor:pointer; font-size:12px}
.icon:hover{background:#f8fafc}
.icon.danger{color:#ef4444}

.table-footer{display:flex; align-items:center; justify-content:space-between; padding:14px 16px; font-size:12px}
.pagination{display:flex; align-items:center; gap:6px}
.page{min-width:30px; height:30px; padding:0 8px; border-radius:6px; border:1px solid #e5e7eb; background:#fff; cursor:pointer; font-size:12px}
.page.active{background:#22c55e; color:#fff; border-color:#22c55e}
.page:disabled{opacity:.5; cursor:not-allowed}

/* Skeleton Loading Styles */
.skeleton-table {
  width: 100%;
}

.skeleton-header {
  display: flex;
  gap: 16px;
  padding: 14px 16px;
  background: #f9fbfd;
  border-bottom: 1px solid #e5e7eb;
}

.skeleton-body {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.skeleton-row {
  display: flex;
  gap: 16px;
  padding: 10px 16px;
  border-bottom: 1px solid #e5e7eb;
}

.skeleton-line {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
  flex: 1;
}

.skeleton-th {
  height: 20px;
  min-width: 80px;
}

.skeleton-td {
  height: 16px;
  min-width: 60px;
}

.skeleton-th:nth-child(1) { flex: 0 0 100px; } /* Número */
.skeleton-th:nth-child(2) { flex: 0 0 200px; } /* Consulta */
.skeleton-th:nth-child(3) { flex: 0 0 120px; } /* Solicitante */
.skeleton-th:nth-child(4) { flex: 0 0 120px; } /* Agente */
.skeleton-th:nth-child(5) { flex: 0 0 100px; } /* Prioridad */
.skeleton-th:nth-child(6) { flex: 0 0 100px; } /* Estado */
.skeleton-th:nth-child(7) { flex: 0 0 80px; }  /* Canal */
.skeleton-th:nth-child(8) { flex: 0 0 120px; } /* Creado */
.skeleton-th:nth-child(9) { flex: 0 0 80px; }  /* SLA */
.skeleton-th:nth-child(10) { flex: 0 0 120px; } /* Acciones */

.skeleton-td:nth-child(1) { flex: 0 0 100px; } /* Número */
.skeleton-td:nth-child(2) { flex: 0 0 200px; } /* Consulta */
.skeleton-td:nth-child(3) { flex: 0 0 120px; } /* Solicitante */
.skeleton-td:nth-child(4) { flex: 0 0 120px; } /* Agente */
.skeleton-td:nth-child(5) { flex: 0 0 100px; } /* Prioridad */
.skeleton-td:nth-child(6) { flex: 0 0 100px; } /* Estado */
.skeleton-td:nth-child(7) { flex: 0 0 80px; }  /* Canal */
.skeleton-td:nth-child(8) { flex: 0 0 120px; } /* Creado */
.skeleton-td:nth-child(9) { flex: 0 0 80px; }  /* SLA */
.skeleton-td:nth-child(10) { flex: 0 0 120px; } /* Acciones */

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
