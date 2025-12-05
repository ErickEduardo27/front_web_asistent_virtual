<template>
  <div class="container-fluid g-4">
    <!-- KPIs superiores -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card kpi">
          <div class="card-body">
            <div class="d-flex align-items-start justify-content-between">
              <div>
                <div class="text-uppercase small text-muted">Tickets Totales (Mes)</div>
                <div class="display-6 fw-bold">{{ ticketsTotalsMes.total_mes }}</div>
                <div v-if="ticketsTotalsMes.variacion_percent !== null && ticketsTotalsMes.variacion_percent !== undefined" class="small d-flex align-items-center gap-1" :class="ticketsTotalsMes.variacion_percent >= 0 ? 'text-success' : 'text-danger'">
                  <i :class="ticketsTotalsMes.variacion_percent >= 0 ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
                  {{ Math.abs(ticketsTotalsMes.variacion_percent) }}% {{ ticketsTotalsMes.variacion_percent >= 0 ? 'vs. mes anterior' : 'vs. mes anterior' }}
                </div>
              </div>
              <div class="kpi-icon bg-primary-subtle text-primary">
                <i class="bi bi-activity"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card kpi">
          <div class="card-body">
            <div class="d-flex align-items-start justify-content-between">
              <div>
                <div class="text-uppercase small text-muted">Tiempo Promedio de Resolución</div>
                <div class="display-6 fw-bold">{{ tiempoResolucion.tiempo_promedio_resolucion ? tiempoResolucion.tiempo_promedio_resolucion : '00:00 h'}}</div>
                <div class="small text-success d-flex align-items-center gap-1">
                  <i class="bi bi-caret-up-fill"></i> {{tiempoResolucion.variacion_porcentual}}% ({{ tiempoResolucion.tendencia}})
                </div>
              </div>
              <div class="kpi-icon bg-primary-subtle text-primary">
                <i class="bi bi-speedometer2"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card kpi">
          <div class="card-body">
            <div class="d-flex align-items-start justify-content-between">
              <div>
                <div class="text-uppercase small text-muted">% SLA Incumplidos</div>
                <div class="display-6 fw-bold">6.8%</div>
                <div class="small text-danger d-flex align-items-center gap-1">
                  <i class="bi bi-caret-down-fill"></i> +1.4 pts vs. semana pasada
                </div>
              </div>
              <div class="kpi-icon bg-primary-subtle text-primary">
                <i class="bi bi-graph-down"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Gráfico área + barras -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-xl-8">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Evolución de Tickets</h6>
              <div>
                <button class="btn btn-sm btn-light rounded-pill px-3">
                  <i class="bi bi-calendar-week me-1"></i> Este Año
                </button>
              </div>
            </div>
            <apexchart type="area" height="270" :options="areaOpts" :series="areaSeries" />
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-4">
        <div class="card h-100">
          <div class="card-body d-flex flex-column">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Nuevos Tickets</h6>
              <!-- <span class="badge rounded-pill bg-success-subtle text-success-emphasis">+18</span> -->
            </div>
            <div class="d-flex align-items-center mb-3">
              <div class="display-6 fw-bold me-2">{{ totalTicketsSemana }}</div>
              <!-- <div class="avatar-stack ms-auto">
                <img v-for="n in 4" :key="n" class="avatar" :src="'https://i.pravatar.cc/36?img='+ (20+n)" />
              </div> -->
            </div>
            <apexchart type="bar" height="210" :options="barOpts" :series="barSeries" />
           <!--  <div class="mt-auto d-grid">
              <button class="btn btn-primary rounded-pill">Ver detalle <i class="bi bi-arrow-right-short"></i></button>
            </div> -->
          </div>
        </div>
      </div>
    </div>

    <!-- Tablas -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <h6 class="fw-semibold mb-3">Categorías de Ticket & Desempeño</h6>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr class="small text-muted">
                    <th>Categoría</th>
                    <th>Tickets</th>
                    <th>Porcentaje</th>
                    <th>T. Promedio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in categorias" :key="i">
                    <td class="d-flex align-items-center gap-2">
                       {{ row.subconsulta_nombre }}
                    </td>
                    <td>{{ row.cantidad_tickets }}</td>
                    <td>{{ row.porcentaje }}%</td>
                    <td>{{ row.tiempo_promedio_resolucion }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <h6 class="fw-semibold mb-3">Resumen Operativo</h6>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr class="small text-muted">
                    <th>Estado</th>
                    <th>Tickets</th>
                    <th>Prev.Period</th>
                    <th>% Cambio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in resumen" :key="i">
                    <td>
                      <a href="#" class="text-decoration-none">{{ row.estados }}</a><br>
                      <small class="text-muted">Última actualización – 13min <i class="bi bi-arrow-repeat ms-1"></i></small>
                    </td>
                    <td>{{ row.cantidad_actual }}</td>
                    <td>{{ row.cantidad_anterior }}</td>
                    <td :class="row.variacion_porcentual.startsWith('-') ? 'text-danger' : 'text-success'">
                      {{ row.variacion_porcentual }} <i :class="row.variacion_porcentual.startsWith('-') ? 'bi bi-caret-down-fill' : 'bi bi-caret-up-fill'"></i>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Donut semicircular + mapa (mock) -->
    <!-- <div class="row g-3 mt-1">
      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Origen de Solicitudes</h6>
              <button class="btn btn-sm btn-light rounded-pill px-3">
                <i class="bi bi-funnel me-1"></i> Portal / Bot
              </button>
            </div>

            <div class="d-flex align-items-center justify-content-center my-3">
              <div class="gauge">
                <div class="gauge-fill" :style="{ '--value': '34' }"></div>
                <div class="gauge-cover">
                  <div class="h4 fw-bold mb-0">34%</div>
                  <small class="text-muted">Atención automatizada (IA)</small>
                </div>
              </div>
            </div>

            <p class="text-muted small text-center">
              Porcentaje de tickets resueltos por chatbot / respuestas guiadas sin intervención humana.
            </p>

            <div class="text-center">
              <button class="btn btn-success rounded-pill">Más detalles</button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Tickets por Sede / Región</h6>
              <button class="btn btn-sm btn-light rounded-pill px-3"><i class="bi bi-calendar-event me-1"></i> Hoy</button>
            </div>

            <div class="row g-3">
              <div class="col-12 col-lg-7">

                <img class="img-fluid rounded-3 border" src="https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?q=80&w=1200&auto=format&fit=crop" alt="map" />
              </div>
              <div class="col-12 col-lg-5">
                <ul class="list-unstyled m-0">
                  <li v-for="(c, i) in sedes" :key="i" class="d-flex align-items-center justify-content-between py-2 border-bottom small">
                    <div class="d-flex align-items-center gap-2">
                      <span class="me-1">{{ c.flag }}</span>
                      <span class="fw-semibold">{{ c.value.toLocaleString() }}</span>
                      <span class="text-muted"> {{ c.label }}</span>
                    </div>
                    <span :class="c.delta>0 ? 'text-success' : 'text-danger'">{{ c.delta>0 ? '+'+c.delta+'%' : c.delta+'%' }}</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div> -->

    <!-- Métricas adicionales -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <h6 class="fw-semibold mb-3">Tickets Pendientes por Responsable</h6>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr class="small text-muted">
                    <th>Responsable</th>
                    <th>Pendientes</th>
                    <th>Resueltos</th>
                    <th>T. Promedio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(r, i) in responsables" :key="i">
                    <td class="d-flex align-items-center gap-2">
                      <img :src="r.avatar" width="24" height="24" class="rounded-circle" /> {{ r.agente }}
                    </td>
                    <td>{{ r.tickets_pendientes }}</td>
                    <td>{{ r.tickets_resueltos }}</td>
                    <td>{{ r.tiempo_promedio_resolucion }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <!-- Tarjeta: Cumplimiento SLA por Sede (estilo mapa + ranking) -->
      <!-- Tarjeta: Cumplimiento de SLA por Sede (estilo "mapa + ranking") -->
<div class="row g-3 mt-1">
  <div class="col-12">
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h6 class="mb-0 fw-semibold">Tickets por sede</h6>
          <button class="btn btn-sm btn-light rounded-pill px-3">
            <i class="bi bi-calendar-event me-1"></i> Hoy
          </button>
        </div>

        <div class="row g-3 align-items-center">
          <!-- MAPA -->
          <div class="col-12 col-lg-7">
            <div class="sla-map position-relative rounded-3 border overflow-hidden">
              <!-- Imagen base (puedes cambiarla por tu svg/mapa corporativo) -->
              <img
                class="img-fluid w-100 d-block opacity-75"
                src="https://3techagency.com/wp-content/uploads/2025/01/SEO.webp"
                alt="world-map"
              />

              <!-- Punto central (hub) -->
              <span class="hub"></span>

              <!-- Puntos + líneas punteadas (posiciones relativas, ajusta si deseas) -->
              <span class="dot" style="--x:18%; --y:36%; --delay:0.0s" title="Retail Lima"></span>
              <span class="link" style="--x1:50%; --y1:50%; --x2:18%; --y2:36%;"></span>

              <span class="dot" style="--x:32%; --y:60%; --delay:.05s" title="CD Huachipa"></span>
              <span class="link" style="--x1:50%; --y1:50%; --x2:32%; --y2:60%;"></span>

              <span class="dot" style="--x:44%; --y:55%; --delay:.1s" title="Planta 1323"></span>
              <span class="link" style="--x1:50%; --y1:50%; --x2:44%; --y2:55%;"></span>

              <span class="dot" style="--x:47%; --y:62%; --delay:.15s" title="Topitex Chincha"></span>
              <span class="link" style="--x1:50%; --y1:50%; --x2:47%; --y2:62%;"></span>
            </div>
          </div>

          <!-- RANKING -->
          <div class="col-12 col-lg-5">
            <ul class="list-unstyled m-0">
              <li
                v-for="(s, i) in sedesSLA"
                :key="i"
                class="d-flex align-items-center justify-content-between py-2 border-bottom small"
              >
                <div class="d-flex align-items-center gap-2">
                  <span class="flag">{{ s.icon }}</span>
                  <span class="h6 fw-semibold mb-0">{{ s.sla.toLocaleString(undefined,{minimumFractionDigits:1, maximumFractionDigits:1}) }}%</span>
                  <span class="text-muted"> {{ s.label }} </span>
                </div>
                <span :class="s.delta >= 0 ? 'text-success' : 'text-danger'">
                  {{ s.delta >= 0 ? '+'+s.delta+'%' : s.delta+'%' }}
                </span>
              </li>
            </ul>
            <div class="mt-3 small text-muted">
              % SLA = tickets cerrados dentro del tiempo comprometido / tickets cerrados (hoy).
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>
      <!-- <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <h6 class="fw-semibold mb-3">Top Temas y Alertas SLA</h6>
            <div class="row g-3">
              <div class="col-12 col-lg-6">
                <ul class="list-unstyled m-0">
                  <li class="d-flex align-items-center justify-content-between py-2 border-bottom small" v-for="(t, i) in topTemas" :key="'t'+i">
                    <span class="text-truncate">{{ t.tema }}</span>
                    <span class="fw-semibold">{{ t.tickets }}</span>
                  </li>
                </ul>
              </div>
              <div class="col-12 col-lg-6">
                <ul class="list-unstyled m-0">
                  <li class="d-flex align-items-center justify-content-between py-2 border-bottom small" v-for="(a, i) in alertas" :key="'a'+i">
                    <span class="text-truncate"><i class="bi bi-exclamation-triangle-fill me-1"></i> {{ a.titulo }}</span>
                    <span :class="a.minutos <= 30 ? 'text-danger' : 'text-warning'">{{ a.minutos }}m</span>
                  </li>
                </ul>
                <div class="mt-3 small text-muted">Satisfacción post atención (últimos 30 días): <span class="fw-semibold">4.6 / 5</span></div>
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </div>

  </div>
</template>

<script setup lang="ts">
import  DashboardService  from '@/services/dashboard'
import { onMounted, ref, watch } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { useWebSocket } from '@/composables/useWebSocket'
import { API_CONFIG } from '@/config/api'
import { onUnmounted } from 'vue'
const apexchart = VueApexCharts

const ticketsTotalsMes = ref({
  total_mes: 0,
  total_mes_anterior: 0,
  variacion_percent: null as number | null,
})

const tiempoResolucion = ref({
  tiempo_promedio_resolucion: '04:32 h',
  variacion_porcentual: -9.1,
  tendencia: 'más rápido'
})

const ticketsSemana = ref([18, 26, 32, 41, 38, 36, 28])
const ticketsPorEstado = ref([])
const subconsultas = ref([])
const rendimientoAgentes = ref([])
const totalTicketsSemana = ref(0)


// WebSocket connection
const {
  lastMessage,
  connect: connectWs,
  disconnect: disconnectWs
} = useWebSocket(API_CONFIG.WS_ENDPOINTS.TICKETS)

onMounted(() => {
  /* loadAllDashboardData() */
  // Connect to WebSocket
  connectWs()
})

onUnmounted(() => {
  // Disconnect WebSocket when component is unmounted
  disconnectWs()
})


// WebSocket message handling
watch(lastMessage, (message) => {
  if (!message) return
  loadAllDashboardData()
})

const getTickets = async () => {
  const response = await DashboardService.getTicketsTotalsMes()
  ticketsTotalsMes.value = response
  console.log(response)
}


const getTiempoResolucionData = async () => {
  try {
    const response = await DashboardService.getTiempoResolucion()
    tiempoResolucion.value = response
  } catch (error) {
    console.error('Error fetching tiempo resolucion:', error)
  }
}

const getTicketsMensualesData = async () => {
  try {
    const response = await DashboardService.getTicketsMensualesAbiertoCerrado()
    areaSeries.value = [
      { name: 'Abiertos', data: response.data_abiertos || [] },
      { name: 'Cerrados', data: response.data_cerrados || [] }
    ]
  } catch (error) {
    console.error('Error fetching tickets mensuales:', error)
  }
}

const getTicketsSemanaData = async () => {
  try {
    const response = await DashboardService.getTicketsSemanaActual()
    const ticketsData = response.data_tickets || []
    barSeries.value = [{ name: 'Nuevos solicitantes', data: ticketsData }]
    // Sumar los valores de data_tickets
    totalTicketsSemana.value = ticketsData.reduce((sum:any, val:any) => sum + val, 0)
  } catch (error) {
    console.error('Error fetching tickets semana:', error)
  }
}

const getTicketsPorEstadoData = async () => {
  try {
    const response = await DashboardService.getTicketsPorEstado()
    resumen.value = response || []
    console.log(resumen.value)
  } catch (error) {
    console.error('Error fetching tickets por estado:', error)
  }
}

const getSubconsultasData = async () => {
  try {
    const response = await DashboardService.getSubconsultasCantidad()
    categorias.value =  response ? response : []
  } catch (error) {
    console.error('Error fetching subconsultas:', error)
  }
}

const getRendimientoAgentesData = async () => {
  try {
    const response = await DashboardService.getRendimientoAgentes()
    responsables.value = response || []
  } catch (error) {
    console.error('Error fetching rendimiento agentes:', error)
  }
}

const loadAllDashboardData = async () => {
  await Promise.all([
    getTickets(),
    getTiempoResolucionData(),
    getTicketsMensualesData(),
    getTicketsSemanaData(),
    getTicketsPorEstadoData(),
    getSubconsultasData(),
    getRendimientoAgentesData()
  ])
}


/* Area chart - Abiertos vs Cerrados */
const areaSeries = ref([
  { name: 'Abiertos', data: [210, 240, 260, 280, 300, 355, 380, 360, 390, 420, 440, 480] },
  { name: 'Cerrados', data: [180, 220, 245, 255, 270, 340, 360, 345, 370, 405, 430, 470] }
])
const areaOpts = ref({
  chart: { toolbar: { show: false }, sparkline: { enabled: false }, foreColor: '#94a3b8' },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 3 },
  xaxis: { categories: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'] },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 90, 100] } },
  colors: ['var(--bs-primary)', 'rgba(var(--bs-primary-rgb), .4)'],
  grid: { borderColor: 'rgba(148,163,184,.2)' }
})

/* Bar chart - Nuevos solicitantes por día */
const barSeries = ref([{ name: 'Nuevos solicitantes', data: [18,26,32,41,38,36,28] }])
const barOpts = ref({
  chart: { toolbar: { show: false }, foreColor: '#94a3b8' },
  plotOptions: { bar: { borderRadius: 8, columnWidth: '45%' } },
  xaxis: { categories: ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'] },
  dataLabels: { enabled: false },
  colors: ['var(--bs-primary)'],
  grid: { borderColor: 'rgba(148,163,184,.2)' }
})

/* Tabla: categorías */
const categorias = ref([
  { icon: 'https://www.svgrepo.com/show/533571/receipt.svg', subconsulta_nombre: 'Boletas y Pagos', cantidad_tickets: '1,085 (33%)', porcentaje: '95.2%', tiempo_promedio_resolucion: '3h 40m' }
])

/* Tabla: resumen operativo (estado / prioridad) */
const resumen = ref([
  { estados: 'Abiertos', cantidad_actual: '840', cantidad_anterior: '912', variacion_porcentual: '-7.9%' },
  { estados: 'En proceso', cantidad_actual: '415', cantidad_anterior: '370', variacion_porcentual: '+12.2%' },
  { estados: 'Cerrados', cantidad_actual: '1,985', cantidad_anterior: '1,836', variacion_porcentual: '+8.1%' },
  { estados: 'Urgente', cantidad_actual: '42', cantidad_anterior: '41', variacion_porcentual: '+2.4%' },
  { estados: 'Alta prioridad', cantidad_actual: '268', cantidad_anterior: '299', variacion_porcentual: '-10.4%' },
])

/* Sedes / regiones */
const sedes = ref([
  { flag: '🏬', label: 'Retail Lima · Últ. mes', value: 1250, delta: 5.2 },
  { flag: '🏭', label: 'Planta 1323 · Últ. mes', value: 680, delta: 2.1 },
  { flag: '🏭', label: 'Topitex Chincha · Últ. mes', value: 340, delta: -3.0 },
  { flag: '📦', label: 'CD Huachipa · Últ. mes', value: 290, delta: 6.3 },
])

/* Métricas adicionales */
const responsables = ref([
  { avatar: 'https://i.pravatar.cc/40?img=12', agente: 'A. Gómez', tickets_pendientes: 46, tickets_resueltos: '93%', tiempo_promedio_resolucion: '3h 12m' },
  { avatar: 'https://i.pravatar.cc/40?img=22', agente: 'B. Rojas', tickets_pendientes: 38, tickets_resueltos: '95%', tiempo_promedio_resolucion: '2h 48m' },
  { avatar: 'https://i.pravatar.cc/40?img=32', agente: 'C. Torres', tickets_pendientes: 29, tickets_resueltos: '88%', tiempo_promedio_resolucion: '6h 05m' },
  { avatar: 'https://i.pravatar.cc/40?img=42', agente: 'D. Silva', tickets_pendientes: 27, tickets_resueltos: '97%', tiempo_promedio_resolucion: '2h 20m' },
])

const topTemas = ref([
  { tema: 'Boleta no visible', tickets: 356 },
  { tema: 'Certificado laboral', tickets: 214 },
  { tema: 'Vacaciones / Goce', tickets: 198 },
  { tema: 'EPS – Afiliación', tickets: 163 },
  { tema: 'Descuentos / Observaciones', tickets: 151 },
])

const alertas = ref([
  { titulo: 'Vence en 15m · Urgente: Boletas – Tienda 023', minutos: 15 },
  { titulo: 'Vence en 28m · Constancia para trámite visa', minutos: 28 },
  { titulo: 'Vence en 45m · Permiso médico – Planta 1323', minutos: 45 },
  { titulo: 'Vence en 55m · Caso clima – Retail Surco', minutos: 55 },
])


const sedesSLA = ref([
  { icon: '🇵🇪', label: 'Retail Lima · Hoy',    sla: 96.2, delta: 2.5 },
  { icon: '🏭',  label: 'Planta 1323 · Hoy',    sla: 93.8, delta: 1.2 },
  { icon: '🏭',  label: 'Topitex Chincha · Hoy',sla: 91.4, delta: 0.8 },
  { icon: '📦',  label: 'CD Huachipa · Hoy',    sla: 88.7, delta: -1.3 },
])

</script>

<style scoped>
/* Tarjetas suaves */
.card {
  border-radius: 1rem;
  box-shadow: 0 .5rem 1.25rem rgba(0, 0, 0, .06);
  border: 1px solid rgba(0,0,0,.05);
}

/* KPI icon container */
.kpi .kpi-icon{
  width: 44px; height: 44px;
  display: grid; place-items: center;
  border-radius: .9rem;
  font-size: 1.25rem;
}

/* Avatar stack */
.avatar-stack .avatar{
  width: 32px; height: 32px; border-radius: 50%;
  border: 2px solid #fff; margin-left: -10px;
}
.avatar-stack .avatar:first-child{ margin-left: 0; }

/* Semigauge puro CSS */
.gauge{
  width: 220px; aspect-ratio: 1 / 1;
  position: relative;
}
.gauge::before{
  content: "";
  position: absolute; inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(closest-side, #fff 78%, transparent 79% 100%),
    conic-gradient(var(--gauge-color, var(--bs-primary)) calc(var(--value, 0) * 1%), #e9ecef 0);
  transform: rotate(-90deg);
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.06);
}
.gauge-fill{ display: none; } /* placeholder */
.gauge-cover{
  position: absolute; inset: 12% 12% auto 12%;
  top: 12%; left: 12%; right: 12%;
  bottom: 12%;
  border-radius: 50%;
  display: grid; place-items: center;
  transform: translateY(8%);
  background: #fff;
  box-shadow: 0 .25rem .5rem rgba(0,0,0,.03);
  text-align: center;
}




/* --- Mapa tipo "analytics" --- */
.sla-map { aspect-ratio: 16/9; background: #fff; }
.sla-map .hub{
  position: absolute; left: 50%; top: 50%;
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--bs-success);
  box-shadow: 0 0 0 .25rem rgba(var(--bs-success-rgb), .15);
  transform: translate(-50%, -50%);
}
.sla-map .dot{
  --x: 50%; --y: 50%; --delay: 0s;
  position: absolute; left: var(--x); top: var(--y);
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--bs-success);
  transform: translate(-50%, -50%) scale(.9);
  box-shadow: 0 0 0 .25rem rgba(var(--bs-success-rgb), .15);
  animation: pop .35s ease var(--delay) both;
}
.sla-map .link{
  /* Línea punteada entre hub (x1,y1) y punto (x2,y2) */
  --x1: 50%; --y1: 50%; --x2: 50%; --y2: 50%;
  position: absolute; inset: 0;
  pointer-events: none;
}
.sla-map .link::before{
  content: "";
  position: absolute;
  /* calculamos la línea con transform y ancho = distancia */
  left: calc(var(--x1));
  top: calc(var(--y1));
  width: calc( ( (var(--x2) - var(--x1)) * 1 ) );
  height: 0;
}
.sla-map .link::after{
  content: "";
  position: absolute;
  left: calc((var(--x1)));
  top: calc((var(--y1)));
  /* vector */
  width: calc( ( (var(--x2) - var(--x1)) * 1 ) );
  height: 1px;
  background-image: linear-gradient(to right, rgba(0,0,0,0) 0, rgba(0,0,0,0) 4px, rgba(0,0,0,.25) 4px, rgba(0,0,0,.25) 8px);
  background-size: 8px 1px;
  transform-origin: left center;
  transform:
    translate(-0.5px, -0.5px)
    rotate(calc( atan2( (var(--y2) - var(--y1)), (var(--x2) - var(--x1)) ) * 1rad ));
  opacity: .6;
}

/* Ajuste visual para la lista tipo ranking (como la imagen ejemplo) */
.flag { width: 18px; display: inline-block; text-align: center; }

/* Animación sutil de aparición de puntos */
@keyframes pop{
  from { transform: translate(-50%, -50%) scale(0); opacity: 0; }
  to   { transform: translate(-50%, -50%) scale(.9); opacity: 1; }
}
</style>
