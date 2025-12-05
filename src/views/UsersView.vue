<template>
 <section class="contacts-wrap">
   <header class="header">
     <h2>Usuarios</h2>
     <div class="header__right">
       <div class="per-page">
         <label>
           <select v-model.number="pageSize">
             <option :value="10">10</option>
             <option :value="25">25</option>
             <option :value="50">50</option>
           </select>
           registros por pÃ¡gina
         </label>
       </div>
       <div class="spacer"/>
       <!-- <button class="btn ghost" @click="onFilter"><svg class="i" viewBox="0 0 24 24"><path d="M3 5h18M6 12h12M10 19h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Filtrar</button> -->
       <button class="btn solid btn-sm" @click="onAdd"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Nuevo</button>
       <div class="search">
         <input v-model="q" placeholder="Buscar..." />
       </div>
     </div>
   </header>
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <!-- <th class="w-24"><input type="checkbox" v-model="masterChecked" @change="toggleAll"/></th> -->
              <th @click="sortBy('name')" class="sortable">Nombre <SortArrow :dir="sort.key==='name'?sort.dir:undefined"/></th>
              <th @click="sortBy('email')" class="sortable">Correo <SortArrow :dir="sort.key==='email'?sort.dir:undefined"/></th>
              <th @click="sortBy('phone')" class="sortable">TelÃ©fono <SortArrow :dir="sort.key==='phone'?sort.dir:undefined"/></th>
              <th @click="sortBy('status')" class="sortable">Perfil <SortArrow :dir="sort.key==='status'?sort.dir:undefined"/></th>
              <th @click="sortBy('status')" class="sortable">Estado <SortArrow :dir="sort.key==='status'?sort.dir:undefined"/></th>
             <!--  <th @click="sortBy('source')" class="sortable">Fuente <SortArrow :dir="sort.key==='source'?sort.dir:undefined"/></th> -->
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row) in paged" :key="row.id">
              <!-- <td><input type="checkbox" v-model="checked" :value="row.id"/></td> -->
              <td>
                <div class="cell-customer">
                  <Avatar :src="row.avatar" :name="row.name"/>
                  <span class="name">{{ row.name }}</span>
                </div>
              </td>
              <td class="muted">{{ row.email }}</td>
              <td class="muted">{{ row.phone }}</td>
              <td class="muted">{{ row.perfil_nombre}}</td>
              <td>
                <span class="pill" :class="row.status.toLowerCase()">
                  <!-- <template v-if="row.badge">
                    <span class="pill -tiny new">{{ row.badge }}</span>
                  </template> -->
                  {{ row.status ==='Active'? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <!-- <td class="muted">{{ row.source }}</td> -->
              <td class="actions">
               <!--  <button class="icon" title="Detalles"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.5"/><path d="M12 8v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button> -->
                <button class="icon" title="Editar" @click="handleEdit(row)"><svg viewBox="0 0 24 24"><path d="M4 20h4l10-10-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 6l4 4" stroke="currentColor" stroke-width="2"/></svg></button>
                <!-- <button class="icon" title="Vincular"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 0 1-7-7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button> -->
                <button class="icon" :title="row.status === 'Active' ? 'Desactivar' : 'Activar'" @click="handleToggleStatus(row)" :class="{ danger: row.status === 'Active' }">
                  <svg v-if="row.status === 'Active'" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                  <svg v-else viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </button>
                <button class="icon danger" title="Eliminar"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <footer class="table-footer">
        <div class="muted">Mostrando {{ startIndex+1 }} a {{ Math.min(startIndex+pageSize, totalCount) }} de {{ totalCount }} registros</div>
        <nav class="pagination">
          <button class="page" :disabled="page===1" @click="page=1">1</button>
          <button class="page" :class="{active: page===2}" :disabled="totalPages<2" @click="page=2">2</button>
          <button class="page next" :disabled="page===totalPages" @click="page = Math.min(totalPages, page+1)">â€º</button>
        </nav>
      </footer>
    </div>
   <!-- User Create Modal -->
  <Teleport to="body">
    <UserCreateModal
      :open="showCreateModal"
      @update:open="showCreateModal = $event"
      @created="handleUserCreated"
    />
  </Teleport>
  <!-- User Edit Modal -->
  <Teleport to="body">
    <UserEditModal
      :open="showEditModal"
      @update:open="showEditModal = $event"
      @updated="handleUserUpdated"
      :user="selectedUser"
    />
  </Teleport>
  <!-- User Status Confirm Modal -->
  <Teleport to="body">
    <UserStatusConfirmModal
      :isOpen="showStatusConfirmModal"
      :userName="selectedUser?.nombre || 'Usuario'"
      :isActivating="selectedUser?.estado === false"
      @confirm="handleStatusConfirmAction"
      @cancel="showStatusConfirmModal = false"
    />
  </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, defineComponent, h, onMounted, watch } from 'vue'
import UserCreateModal from '@/components/modals/UserCreateModal.vue'
import usuarioService, { type Usuario } from '@/services/usuario'
import UserStatusConfirmModal from '@/components/modals/UserStatusConfirmModal.vue'
import UserEditModal from '@/components/modals/UserEditModal.vue'

/* --- Small presentational components --- */
const Avatar = defineComponent({
  props: { src: String, name: { type: String, required: true } },
  setup(props: { src?: string; name: string }){
    const initials = computed(()=> props.name.split(' ').map((s: string)=>s[0]).slice(0,2).join('').toUpperCase())
    return () => h('div', { class: 'avatar' }, [
      props.src ? h('img', { src: props.src, alt: '' }) : h('span', initials.value)
    ])
  }
})

const SortArrow = defineComponent({
  props: { dir: String as ()=>'asc'|'desc'|undefined },
  setup(p: { dir?: 'asc'|'desc' }){
    return () => h('span', {
      class: p.dir ? ['sort', p.dir] : 'sort neutral'
    })
  }
})

/* --- Data --- */
const usuarios = ref<Usuario[]>([])

const isLoadingUsers = ref(false)

// Convertir usuarios a formato de tabla
const rows = computed(() => {
  return usuarios.value.map(usuario => ({
    id: usuario.id,
    name: usuario.nombre,
    email: usuario.email,
    phone: '', // No hay telÃ©fono en el modelo de usuario
    status: usuario.estado ? 'Active' : 'Inactive',
    source: 'Direct', // Valor por defecto
    avatar: '',
    username: usuario.username,
    badge: undefined as string | undefined ,// Badge opcional
    perfil_nombre: usuario.perfiles?.[0]?.nombre || '',
    perfil_id: usuario.perfiles?.[0]?.id || 0,
  }))
})

const q = ref('')
const page = ref(1)
const pageSize = ref(10)
const sort = ref<{key: string, dir:'asc'|'desc'}>({key:'nombre', dir:'asc'})
/* const checked = ref<number[]>([])
const masterChecked = ref(false) */
const showCreateModal = ref(false)
const totalCount = ref(0)
const showEditModal = ref(false)
const selectedUser = ref<Usuario | null>(null)
const showStatusConfirmModal = ref(false)

// PaginaciÃ³n del lado del servidor
const totalPages = computed(()=> Math.max(1, Math.ceil(totalCount.value / pageSize.value)))
const startIndex = computed(()=> (page.value-1)*pageSize.value)
const paged = computed(()=> rows.value)

function sortBy(k: string){
  if (sort.value.key === k) {
    sort.value.dir = sort.value.dir==='asc'?'desc':'asc'
  } else {
    sort.value = {key:k, dir:'asc'}
  }
  reloadData()
}
/* function toggleAll(){
  checked.value = masterChecked.value ? paged.value.map((r: any)=>r.id) : []
} */
// Cargar usuarios desde la API
const loadUsers = async () => {
  isLoadingUsers.value = true
  try {
    const ordering = sort.value.dir === 'desc' ? `-${sort.value.key}` : sort.value.key
    const response = await usuarioService.getAll({
      page: page.value,
      page_size: pageSize.value,
      search: q.value || undefined,
      ordering: ordering
    })
    usuarios.value = response.results

    totalCount.value = response.count
  } catch (error) {
    console.error('Error cargando usuarios:', error)
    usuarios.value = []
    totalCount.value = 0
  } finally {
    isLoadingUsers.value = false
  }
}

// Recargar datos (resetear pÃ¡gina a 1)
const reloadData = () => {
  page.value = 1
  loadUsers()
}

// Cargar usuarios al montar el componente
onMounted(() => {
  loadUsers()
})

// Watch para recargar cuando cambien los filtros
watch([q, pageSize], () => {
  reloadData()
})

// Watch para recargar cuando cambie la pÃ¡gina
watch(page, () => {
  loadUsers()
})

function onAdd(){
  showCreateModal.value = true
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function onFilter(){ /* hook to open filters */ }
function handleUserCreated(user: Usuario){
  console.log('Usuario creado:', user)
  // Recargar la lista completa desde el servidor
  reloadData()
}
function handleUserUpdated(user: Usuario){
  console.log('Usuario actualizado:', user)
  // Recargar la lista completa desde el servidor
  reloadData()
}
function handleEdit(row: any)  // eslint-disable-line @typescript-eslint/no-explicit-any
{
  const usuario = usuarios.value.find(u => u.id === row.id)
  if (usuario) {
    selectedUser.value = usuario
    showEditModal.value = true
  }
}
function handleToggleStatus(row: any)  // eslint-disable-line @typescript-eslint/no-explicit-any
{
  const usuario = usuarios.value.find(u => u.id === row.id)
  if (usuario) {
    selectedUser.value = usuario
    showStatusConfirmModal.value = true
  }
}
function handleStatusConfirmAction(){
  if (selectedUser.value) {
    usuarioService.update(selectedUser.value.id, { estado: !selectedUser.value.estado })
      .then(updatedUser => {
        console.log('Estado actualizado:', updatedUser)
        reloadData()
        showStatusConfirmModal.value = false
        selectedUser.value = null
      })
      .catch(error => {
        console.error('Error actualizando estado:', error)
        showStatusConfirmModal.value = false
      })
  }
}
</script>

<style scoped>
*{box-sizing:border-box}

.contacts-wrap{padding:16px}
.header{display:flex; align-items:center; gap:12px; margin-bottom:12px}
.header h2{font-size:20px; font-weight:700; color:#111827}
.header__right{display:flex; align-items:center; gap:8px; margin-left:auto}
.per-page label{display:flex; align-items:center; gap:6px; color:#6b7280; font-size:12px}
.per-page select{border:1px solid #e5e7eb; background:#fff; border-radius:6px; padding:4px 6px; font-size:12px}
.search input{border:1px solid #e5e7eb; border-radius:6px; padding:6px 10px; width:180px; font-size:13px}
.btn{display:inline-flex; align-items:center; gap:6px; border-radius:6px; padding:6px 10px; font-weight:600; cursor:pointer; border:1px solid #e5e7eb; font-size:13px}
.btn .i{width:16px; height:16px}
.btn.ghost{background:#fff}
.btn.solid{background:#22c55e; color:#fff; border-color:#22c55e}
.btn.btn-sm{padding:5px 8px; font-size:12px}
.spacer{width:8px}

.card{background:#fff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden}
.table-wrap{overflow:auto}

table{width:100%; border-collapse:separate; border-spacing:0}
thead th{background:#f9fbfd; color:#6b7280; font-weight:700; font-size:12px; text-align:left; padding:10px 12px; border-bottom:1px solid #e5e7eb; position:sticky; top:0}
th.w-24{width:24px}
.sortable{cursor:pointer}
.sort{display:inline-block; width:10px; height:10px; margin-left:6px; vertical-align:middle; position:relative}
.sort::before, .sort::after{content:''; position:absolute; left:3px; border-left:4px solid transparent; border-right:4px solid transparent}
.sort.neutral::before{border-top:6px solid #cbd5e1; top:0}
.sort.neutral::after{border-bottom:6px solid #cbd5e1; bottom:0}
.sort.asc::before{border-top:6px solid #22c55e; top:0}
.sort.asc::after{border-bottom:6px solid #cbd5e1; bottom:0}
.sort.desc::before{border-top:6px solid #cbd5e1; top:0}
.sort.desc::after{border-bottom:6px solid #22c55e; bottom:0}

tbody td{padding:10px 12px; border-bottom:1px solid #e5e7eb; font-size:13px; color:#111827}
.muted{color:#6b7280}
.cell-customer{display:flex; align-items:center; gap:10px}
.avatar{width:32px; height:32px; border-radius:50%; background:#e5e7eb; display:grid; place-items:center; font-weight:700; color:#374151; overflow:hidden; font-size:12px}
.avatar img{width:100%; height:100%; object-fit:cover}

.pill{display:inline-flex; align-items:center; gap:6px; padding:4px 8px; border-radius:999px; font-size:11px; background:#eefdf4; color:#16a34a; border:1px solid #d1fae5}
.pill.inactive{background:#f4f6fb; color:#6b7280; border-color:#e5e7eb}
.pill.-tiny{padding:2px 6px; background:#e9f2ff; color:#2563eb; border:0}
.pill.-tiny.new{background:#e9f2ff; color:#2563eb}

.actions{display:flex; gap:6px; justify-content:flex-end;text-wrap-mode: nowrap;padding:14px 14px;}
.icon{width:24px; height:24px; display:grid; place-items:center; border-radius:4px; border:1px solid #e5e7eb; background:#fff; color:#64748b; cursor:pointer; transition:all 0.2s}
.icon:hover{background:#f8fafc; border-color:#cbd5e1}
.icon.danger{color:#ef4444}
.icon.danger:hover{background:#fef2f2}

.table-footer{display:flex; align-items:center; justify-content:space-between; padding:10px 12px; font-size:12px; background:#f9fbfd; border-top:1px solid #e5e7eb}
.pagination{display:flex; align-items:center; gap:4px}
.page{min-width:28px; height:28px; padding:0 6px; border-radius:4px; border:1px solid #e5e7eb; background:#fff; cursor:pointer; font-size:12px; transition:all 0.2s}
.page.active{background:#22c55e; color:#fff; border-color:#22c55e}
.page:disabled{opacity:.5; cursor:not-allowed}
.page:hover:not(:disabled){background:#f8fafc}
</style>






