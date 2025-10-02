<!-- src/pages/Dashboard.vue -->
<template>
  <div class="container-fluid g-4" style="max-width: 80rem;">

    <!-- Header: saludo + buscador + iconitos -->
    <!-- <div class="row align-items-center g-3">
      <div class="col-12 col-xl">
        <div class="card border-0 shadow-sm rounded-4">
          <div class="card-body d-flex align-items-center justify-content-between gap-3 py-3">
            <div class="d-flex align-items-center gap-3">
              <button class="btn btn-light rounded-circle p-2 border">
                <i class="bi bi-list"></i>
              </button>
              <h5 class="mb-0 fw-semibold">Good Morning, James!</h5>
            </div>
            <div class="d-flex align-items-center gap-2 flex-fill" style="max-width: 520px;">
              <div class="input-group rounded-pill overflow-hidden bg-body">
                <span class="input-group-text bg-transparent border-0 ps-3"><i class="bi bi-search"></i></span>
                <input type="text" class="form-control border-0" placeholder="Search here..." />
              </div>
            </div>
            <div class="d-none d-md-flex align-items-center gap-2">
              <button class="btn btn-light rounded-circle border"><span class="fi fi-us fis"></span></button>
              <button class="btn btn-light rounded-circle border"><i class="bi bi-bell"></i></button>
              <button class="btn btn-light rounded-circle border"><i class="bi bi-gear"></i></button>
              <img class="rounded-circle border object-fit-cover" src="https://i.pravatar.cc/44" width="44" height="44" />
            </div>
          </div>
        </div>
      </div>
    </div> -->

    <!-- KPIs superiores -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card kpi">
          <div class="card-body">
            <div class="d-flex align-items-start justify-content-between">
              <div>
                <div class="text-uppercase small text-muted">Sessions</div>
                <div class="display-6 fw-bold">24k</div>
                <div class="small text-success d-flex align-items-center gap-1">
                  <i class="bi bi-caret-up-fill"></i> 8.0% New Sessions Today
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
                <div class="text-uppercase small text-muted">Avg. Sessions</div>
                <div class="display-6 fw-bold">00:18</div>
                <div class="small text-success d-flex align-items-center gap-1">
                  <i class="bi bi-caret-up-fill"></i> 1.5% Weekly Avg.Sessions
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
                <div class="text-uppercase small text-muted">Bounce Rate</div>
                <div class="display-6 fw-bold">36.45%</div>
                <div class="small text-danger d-flex align-items-center gap-1">
                  <i class="bi bi-caret-down-fill"></i> 8% Up Bounce Rate Weekly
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
              <h6 class="mb-0 fw-semibold">Audience Overview</h6>
              <div>
                <button class="btn btn-sm btn-light rounded-pill px-3">
                  <i class="bi bi-calendar-week me-1"></i> This Year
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
              <h6 class="mb-0 fw-semibold">New Visitors</h6>
              <span class="badge rounded-pill bg-success-subtle text-success-emphasis">+6</span>
            </div>
            <div class="d-flex align-items-center mb-3">
              <div class="display-6 fw-bold me-2">1,282</div>
              <div class="avatar-stack ms-auto">
                <img v-for="n in 4" :key="n" class="avatar" :src="'https://i.pravatar.cc/36?img='+ (20+n)" />
              </div>
            </div>
            <apexchart type="bar" height="210" :options="barOpts" :series="barSeries" />
            <div class="mt-auto d-grid">
              <button class="btn btn-primary rounded-pill">More Detail <i class="bi bi-arrow-right-short"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tablas -->
    <div class="row g-3 mt-1">
      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <h6 class="fw-semibold mb-3">Browser Used & Traffic Reports</h6>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr class="small text-muted">
                    <th>Browser</th>
                    <th>Sessions</th>
                    <th>Bounce Rate</th>
                    <th>Transactions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in browsers" :key="i">
                    <td class="d-flex align-items-center gap-2">
                      <img :src="row.icon" width="20" height="20" /> {{ row.name }}
                    </td>
                    <td>{{ row.sessions }}</td>
                    <td>{{ row.bounce }}</td>
                    <td>{{ row.tx }}</td>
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
            <h6 class="fw-semibold mb-3">Total Visits</h6>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr class="small text-muted">
                    <th>Channel</th>
                    <th>Sessions</th>
                    <th>Prev.Period</th>
                    <th>% Change</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in channels" :key="i">
                    <td>
                      <a href="#" class="text-decoration-none">{{ row.channel }}</a><br>
                      <small class="text-muted">Last data updated – 13min ago <i class="bi bi-arrow-repeat ms-1"></i></small>
                    </td>
                    <td>{{ row.sessions }}</td>
                    <td>{{ row.prev }}</td>
                    <td :class="row.change.startsWith('-') ? 'text-danger' : 'text-success'">
                      {{ row.change }} <i :class="row.change.startsWith('-') ? 'bi bi-caret-down-fill' : 'bi bi-caret-up-fill'"></i>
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
    <div class="row g-3 mt-1">
      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Traffic Sources</h6>
              <button class="btn btn-sm btn-light rounded-pill px-3">
                <i class="bi bi-funnel me-1"></i> Direct
              </button>
            </div>

            <div class="d-flex align-items-center justify-content-center my-3">
              <div class="gauge">
                <div class="gauge-fill" :style="{ '--value': '76' }"></div>
                <div class="gauge-cover">
                  <div class="h4 fw-bold mb-0">76%</div>
                  <small class="text-muted">Direct Visitors</small>
                </div>
              </div>
            </div>

            <p class="text-muted small text-center">
              This is a simple hero unit, a simple jumbotron-style component
            </p>

            <div class="text-center">
              <button class="btn btn-success rounded-pill">More details</button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-6">
        <div class="card">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h6 class="mb-0 fw-semibold">Organic Traffic In World</h6>
              <button class="btn btn-sm btn-light rounded-pill px-3"><i class="bi bi-calendar-event me-1"></i> Today</button>
            </div>

            <div class="row g-3">
              <div class="col-12 col-lg-7">
                <!-- Mock map (imagen) -->
                <img class="img-fluid rounded-3 border" src="https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?q=80&w=1200&auto=format&fit=crop" alt="map" />
              </div>
              <div class="col-12 col-lg-5">
                <ul class="list-unstyled m-0">
                  <li v-for="(c, i) in countries" :key="i" class="d-flex align-items-center justify-content-between py-2 border-bottom small">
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
    </div>

    <!-- Footer -->
    <!-- <div class="text-muted small py-4 d-flex justify-content-between">
      <span>© 2025 Rizz-like</span>
      <span>Crafted with <i class="bi bi-heart-fill text-danger"></i></span>
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
const apexchart = VueApexCharts

/* Area chart */
const areaSeries = ref([
  { name: 'Sessions', data: [20, 28, 30, 38, 42, 60, 58, 62, 66, 70, 85, 120] },
  { name: 'Avg. Session', data: [12, 16, 18, 20, 22, 30, 28, 30, 34, 36, 40, 48] }
])
const areaOpts = ref({
  chart: { toolbar: { show: false }, sparkline: { enabled: false }, foreColor: '#94a3b8' },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 3 },
  xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 90, 100] } },
  colors: ['var(--bs-primary)', 'rgba(var(--bs-primary-rgb), .4)'],
  grid: { borderColor: 'rgba(148,163,184,.2)' }
})

/* Bar chart */
const barSeries = ref([{ name: 'Visitors', data: [320,450,560,680,620,590,540] }])
const barOpts = ref({
  chart: { toolbar: { show: false }, foreColor: '#94a3b8' },
  plotOptions: { bar: { borderRadius: 8, columnWidth: '45%' } },
  xaxis: { categories: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] },
  dataLabels: { enabled: false },
  colors: ['var(--bs-primary)'],
  grid: { borderColor: 'rgba(148,163,184,.2)' }
})

/* Tables data */
const browsers = ref([
  { icon: 'https://www.svgrepo.com/show/508902/chrome.svg', name: 'Chrome', sessions: '10853(52%)', bounce: '52.80%', tx: '566(92%)' },
  { icon: 'https://www.svgrepo.com/show/508973/edge.svg', name: 'Microsoft Edge', sessions: '2545(47%)', bounce: '47.54%', tx: '498(81%)' },
  { icon: 'https://www.svgrepo.com/show/383830/internet-explorer.svg', name: 'Internet-Explorer', sessions: '1836(38%)', bounce: '41.12%', tx: '455(74%)' },
  { icon: 'https://www.svgrepo.com/show/509014/opera.svg', name: 'Opera', sessions: '1958(31%)', bounce: '36.82%', tx: '361(61%)' },
  { icon: 'https://www.svgrepo.com/show/508902/chrome.svg', name: 'Chrome', sessions: '10853(52%)', bounce: '52.80%', tx: '566(92%)' },
])

const channels = ref([
  { channel: 'Organic search', sessions: '10853(52%)', prev: '566(92%)', change: '52.80%' },
  { channel: 'Direct', sessions: '2545(47%)', prev: '498(81%)', change: '-17.20%' },
  { channel: 'Referral', sessions: '1836(38%)', prev: '455(74%)', change: '41.12%' },
  { channel: 'Email', sessions: '1958(31%)', prev: '361(61%)', change: '-8.24%' },
  { channel: 'Social', sessions: '1566(26%)', prev: '299(49%)', change: '29.33%' },
])

const countries = ref([
  { flag: '🇺🇸', label: 'USA . Last Month', value: 35365, delta: 2.5 },
  { flag: '🇩🇪', label: 'Germany . Last Month', value: 24865, delta: 1.2 },
  { flag: '🇪🇸', label: 'Spain . Last Month', value: 18369, delta: 0.8 },
  { flag: '🇧🇸', label: 'Bahamas . Last Month', value: 11325, delta: 2.5 },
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
</style>
