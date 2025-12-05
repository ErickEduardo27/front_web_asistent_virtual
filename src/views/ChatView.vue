<template>
  <div class="chat-app">
    <!-- Sidebar -->
    <aside class="sidebar">
      <header class="sidebar__header">
        <nav class="tabs">
          <button class="tab" :class="{active: activeTab==='messages'}" @click="activeTab='messages'">
            Messages
            <span v-if="activeTab==='messages'" class="tab-indicator"></span>
          </button>
          <button class="tab" :class="{active: activeTab==='active'}" @click="activeTab='active'">
            Active
            <span v-if="activeTab==='active'" class="tab-indicator"></span>
          </button>
          <button class="tab" :class="{active: activeTab==='contactos'}" @click="activeTab='contactos'">
            Contactos
            <span v-if="activeTab==='contactos'" class="tab-indicator"></span>
          </button>
        </nav>
        <div class="search">
          <svg viewBox="0 0 24 24" class="search-icon">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input type="text" placeholder="Searching.." v-model="query"/>
        </div>
      </header>

      <!-- Messages/Active Threads -->
      <ul v-if="activeTab !== 'contactos'" class="thread-list">
        <li v-for="thread in filteredThreads" :key="thread.id" class="thread" :class="{selected: thread.id===selectedThread?.id}" @click="selectThread(thread)">
          <div class="avatar">
            <img v-if="thread.avatar" :src="thread.avatar" alt=""/>
            <div v-else>{{ thread.initials }}</div>
            <span v-if="thread.online" class="online-dot"></span>
          </div>
          <div class="thread__main">
            <div class="thread__top">
              <div class="name">{{ thread.name }}</div>
              <div class="time">{{ thread.time }}</div>
            </div>
            <div class="thread__bottom">
              <div class="snippet" :title="thread.snippet">{{ thread.snippet }}</div>
              <div class="meta">
                <span v-if="thread.unread" class="badge">{{ thread.unread }}</span>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <!-- Contactos -->
      <ul v-else class="thread-list">
        <li v-if="loadingContactos" class="thread">
          <div class="spinner">Cargando contactos...</div>
        </li>
        <li v-for="contacto in filteredContactos" :key="contacto.id" class="thread" :class="{selected: contacto.id===selectedContact?.id}" @click="selectContactSingle(contacto)">
          <div class="avatar">
            <div>{{ getInitials(contacto.nombre, contacto.apellidos) }}</div>
          </div>
          <div class="thread__main">
            <div class="thread__top">
              <div class="name">{{ contacto.nombre }} {{ contacto.apellidos }}</div>
              <div class="time">{{ contacto.total_mensajes || 0 }}</div>
            </div>
            <div class="thread__bottom">
              <div class="snippet" :title="contacto.numero_celular">{{ contacto.numero_celular }}</div>
              <div class="meta">
                <span class="badge" v-if="contacto.total_mensajes">{{ contacto.total_mensajes }}</span>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </aside>

    <!-- Conversation -->
    <section class="conversation">
      <!-- Toolbar para Contactos -->
      <div v-if="activeTab === 'contactos'" class="contacts-toolbar">
        <button class="toolbar-btn btn-send-bulk" @click="showContactSelectionModal = true" title="Enviar mensaje a múltiples contactos">
          <span class="btn-icon">📤</span>
          <span class="btn-label">Envío Masivo</span>
        </button>
        <button class="toolbar-btn btn-import" @click="showImportModal = true" title="Importar contactos desde Excel">
          <span class="btn-icon">📥</span>
          <span class="btn-label">Importar</span>
        </button>
      </div>

      <header class="conv__header">
        <div class="conv__title">
          <div class="avatar -md">
            <img v-if="selectedThread?.avatar && activeTab !== 'contactos'" :src="selectedThread?.avatar" alt=""/>
            <div v-else>{{ activeTab === 'contactos' ? getInitials(selectedContact?.nombre, selectedContact?.apellidos) : selectedThread?.initials }}</div>
          </div>
          <div>
            <div class="name">
              {{ activeTab === 'contactos' ? `${selectedContact?.nombre} ${selectedContact?.apellidos}` : selectedThread?.name }}
            </div>
            <div class="lastseen">
              {{ activeTab === 'contactos' ? selectedContact?.numero_celular : 'Last seen: 2 hours ago' }}
            </div>
          </div>
        </div>
        <div class="conv__actions">
          <button class="icon-btn" title="Call">📞</button>
          <button class="icon-btn" title="Video">🎥</button>
          <button class="icon-btn" title="Delete">🗑️</button>
          <button class="icon-btn" title="More">⋯</button>
        </div>
      </header>

      <main class="messages" ref="scrollArea">
        <!-- <div class="message-row info" v-if="infoBanner">
          <span>{{ infoBanner }}</span>
        </div> -->

        <div v-for="m in messages" :key="m.id" class="message-row" :class="m.mine ? 'right' : 'left'">
          <div v-if="!m.mine" class="avatar -sm">
            <img v-if="m.avatar" :src="m.avatar" alt=""/>
            <div v-else>{{ m.initials }}</div>
          </div>
          <div class="bubble" :class="m.mine ? 'bubble--mine' : 'bubble--theirs'">
            <p>{{ m.text }}</p>
            <time v-if="m.time">{{ m.time }}</time>
          </div>
          <div v-if="m.mine" class="avatar -sm -me">
            <img v-if="m.myAvatar" :src="m.myAvatar" alt=""/>
            <div v-else>{{ m.myInitials }}</div>
          </div>
        </div>
      </main>

      <footer class="composer">
        <div v-if="error" class="error-message">{{ error }}</div>

        <!-- Composer para Contactos Individual -->
        <template v-if="activeTab === 'contactos' && selectedContact">
          <button class="ghost" title="Camera" :disabled="isLoading">📷</button>
          <button class="ghost" title="Image" :disabled="isLoading">🖼️</button>
          <button class="ghost" title="Attach" :disabled="isLoading">📎</button>
          <input
            v-model="draftContact"
            type="text"
            class="w-full"
            placeholder="Enviar mensaje a {{ selectedContact?.nombre }}…"
            @keydown.enter="sendIndividualMessage"
            :disabled="isLoading"
          />
          <button class="ghost" title="Voice" :disabled="isLoading">🎤</button>
          <button class="send" @click="sendIndividualMessage" :disabled="isLoading || !draftContact.trim()" aria-label="Send">
            {{ isLoading ? '⏳' : '➤' }}
          </button>
        </template>

        <!-- Composer Normal para otros tabs -->
        <template v-else-if="activeTab !== 'contactos'">
          <button class="ghost" title="Camera" :disabled="isLoading">📷</button>
          <button class="ghost" title="Image" :disabled="isLoading">🖼️</button>
          <button class="ghost" title="Attach" :disabled="isLoading">📎</button>
          <input
            v-model="draft"
            type="text"
            class="w-full"
            placeholder="Type something here…"
            @keydown.enter="send"
            :disabled="isLoading"
          />
          <button class="ghost" title="Voice" :disabled="isLoading">🎤</button>
          <button class="send" @click="send" :disabled="isLoading" aria-label="Send">
            {{ isLoading ? '⏳' : '➤' }}
          </button>
        </template>
      </footer>
    </section>

    <!-- Modal 1: Seleccionar Contactos -->
    <div v-if="showContactSelectionModal" class="modal-overlay" @click.self="closeContactSelectionModal">
      <div class="modal">
        <div class="modal-header">
          <h3>Seleccionar Contactos</h3>
          <button class="close-btn" @click="closeContactSelectionModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="search-modal">
            <svg viewBox="0 0 24 24" class="search-icon-modal">
              <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input
              v-model="searchContactos"
              type="text"
              placeholder="Buscar contacto..."
              class="search-input-modal"
            />
          </div>
          <div class="contacts-selection">
            <div v-if="filteredContactosForSelection.length === 0" class="empty-state">
              No hay contactos disponibles
            </div>
            <div
              v-for="contacto in filteredContactosForSelection"
              :key="contacto.id"
              class="contact-selection-item"
              :class="{ selected: isContactSelected(contacto.id) }"
              @click="toggleContact(contacto)"
            >
              <div class="checkbox-modal">
                <input
                  type="checkbox"
                  :checked="isContactSelected(contacto.id)"
                  @change.stop="toggleContact(contacto)"
                  class="contact-checkbox"
                />
              </div>
              <div class="avatar -sm">
                <div>{{ getInitials(contacto.nombre, contacto.apellidos) }}</div>
              </div>
              <div class="contact-info">
                <div class="name">{{ contacto.nombre }} {{ contacto.apellidos }}</div>
                <div class="phone">{{ contacto.numero_celular }}</div>
              </div>
            </div>
          </div>
          <div class="selected-count">
            {{ selectedContactIds.length }} contacto(s) seleccionado(s)
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeContactSelectionModal">Cancelar</button>
          <button
            class="btn-next"
            @click="goToMessageStep"
            :disabled="selectedContactIds.length === 0"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>

    <!-- Modal 2: Escribir Mensaje -->
    <div v-if="showMessageModal" class="modal-overlay" @click.self="closeMessageModal">
      <div class="modal modal-large">
        <div class="modal-header">
          <h3>Enviar mensaje a {{ selectedContactIds.length }} contacto(s)</h3>
          <button class="close-btn" @click="closeMessageModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="selected-contacts-preview">
            <h4>Contactos que recibirán el mensaje:</h4>
            <div class="contacts-list">
              <div v-for="id in selectedContactIds" :key="id" class="contact-tag">
                {{ contactos.find(c => c.id === id)?.nombre }} {{ contactos.find(c => c.id === id)?.apellidos }}
              </div>
            </div>
          </div>
          <div class="message-input-section">
            <label class="input-label">Escribe tu mensaje:</label>
            <textarea
              v-model="bulkMessage"
              placeholder="Tu mensaje aquí..."
              class="bulk-textarea"
            ></textarea>
            <div class="char-count">{{ bulkMessage.length }} caracteres</div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-back" @click="goBackToContactSelection">
            ← Atrás
          </button>
          <button class="btn-cancel" @click="closeMessageModal">Cancelar</button>
          <button
            class="btn-send"
            @click="sendBulkMessage"
            :disabled="!bulkMessage.trim() || isLoadingBulk"
          >
            {{ isLoadingBulk ? 'Enviando...' : '✓ Enviar a todos' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal 3: Importar Contactos desde Excel -->
    <div v-if="showImportModal" class="modal-overlay" @click.self="closeImportModal">
      <div class="modal modal-large">
        <div class="modal-header">
          <h3>📥 Importar Contactos desde Excel</h3>
          <button class="close-btn" @click="closeImportModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="import-section">
            <h4>Instrucciones:</h4>
            <ul class="instructions">
              <li>El archivo debe estar en formato <strong>.xlsx</strong> o <strong>.csv</strong></li>
              <li>La primera fila debe contener los encabezados: <code>nombre, apellidos, numero_celular, email (opcional), notas (opcional)</code></li>
              <li>Ejemplo de fila: <code>Juan, Pérez, +34123456789, juan@email.com, Cliente importante</code></li>
            </ul>

            <div class="upload-area" @click="fileInput?.click()" @drop.prevent="handleDrop" @dragover.prevent>
              <svg class="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
              <p class="upload-text">
                <strong>Arrastra tu archivo aquí</strong><br>
                o haz click para seleccionar
              </p>
              <input
                ref="fileInput"
                type="file"
                accept=".xlsx,.xls,.csv"
                style="display: none"
                @change="handleFileSelect"
              />
            </div>

            <div v-if="selectedFile" class="file-info">
              <p>📄 Archivo seleccionado: <strong>{{ selectedFile.name }}</strong></p>
              <p>Tamaño: {{ (selectedFile.size / 1024).toFixed(2) }} KB</p>
            </div>

            <div v-if="importPreview.length > 0" class="import-preview">
              <h4>Vista previa (primeros 5 registros):</h4>
              <div class="preview-table">
                <div class="preview-header">
                  <div class="col">Nombre</div>
                  <div class="col">Apellidos</div>
                  <div class="col">Teléfono</div>
                  <div class="col">Email</div>
                </div>
                <div v-for="(contact, idx) in importPreview" :key="idx" class="preview-row">
                  <div class="col">{{ contact.nombre }}</div>
                  <div class="col">{{ contact.apellidos }}</div>
                  <div class="col">{{ contact.numero_celular }}</div>
                  <div class="col">{{ contact.email || '-' }}</div>
                </div>
              </div>
              <p class="preview-count">Total de contactos a importar: <strong>{{ importPreview.length }}</strong></p>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeImportModal">Cancelar</button>
          <button
            class="btn-send"
            @click="confirmImportContacts"
            :disabled="!selectedFile || importPreview.length === 0 || isLoadingImport"
          >
            {{ isLoadingImport ? 'Importando...' : '✓ Importar Contactos' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

 <script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useChat } from '@/composables/useChat'
import contactService from '@/services/contact'
import type { Contact, ContactMessage } from '@/services/contact'
import * as XLSX from 'xlsx'

interface ImportContact {
  nombre: string
  apellidos: string
  numero_celular: string
  email?: string
  notas?: string
}

type Thread = {
  id: number
  name: string
  initials: string
  avatar?: string
  time: string
  snippet: string
  unread?: number
  online?: boolean
  sessionId?: string // ID de sesión de chat
}

type Msg = {
  id: number | string
  text: string
  time: string
  mine: boolean
  avatar?: string
  initials?: string
  myAvatar?: string
  myInitials?: string
}

const {
  isLoading,
  error,
  sendMessage,
  selectThread: selectChatThread
} = useChat()

const query = ref('')
const activeTab = ref<'messages'|'active'|'contactos'>('messages')
const draft = ref('')
const draftContact = ref('')
const selectedThread = ref<Thread | null>(null)
const selectedContact = ref<Contact | null>(null)
const contactos = ref<Contact[]>([])
const loadingContactos = ref(false)
const selectedContactIds = ref<string[]>([])
const showContactSelectionModal = ref(false)
const showMessageModal = ref(false)
const bulkMessage = ref('')
const isLoadingBulk = ref(false)
const searchContactos = ref('')
const showImportModal = ref(false)
const selectedFile = ref<File | null>(null)
const importPreview = ref<ImportContact[]>([])
const isLoadingImport = ref(false)
/* const infoBanner = ref('Can be verified on any platform using docker?') */

const threads = ref<Thread[]>([
  {
    id: 1,
    name: 'Mary Schneider',
    initials: 'MS',
    avatar: 'https://i.pravatar.cc/44?img=7',
    time: '5 min ago',
    snippet: 'Typing…',
    unread: 3,
    online: true
  },
  {
    id: 2,
    name: 'Daniel Madsen',
    initials: 'DM',
    avatar: 'https://i.pravatar.cc/44?img=1',
    time: '5 min ago',
    snippet: 'Typing…',
    unread: 3,
    online: true
  },
  {
    id: 3,
    name: 'James Andrews',
    initials: 'JA',
    avatar: 'https://i.pravatar.cc/44?img=2',
    time: '30 min ago',
    snippet: 'Amazing Work!! 🔥',
    unread: 1,
    online: false
  },
  {
    id: 4,
    name: 'Shauna Jones',
    initials: 'SJ',
    avatar: 'https://i.pravatar.cc/44?img=3',
    time: 'Yesterday',
    snippet: 'Congratulations!',
    online: false
  },
  {
    id: 5,
    name: 'Frank Wei',
    initials: 'FW',
    avatar: 'https://i.pravatar.cc/44?img=4',
    time: '1 Feb',
    snippet: 'Voice message! 🎙️',
    online: false
  },
  {
    id: 6,
    name: 'Karen Savage',
    initials: 'KS',
    avatar: 'https://i.pravatar.cc/44?img=5',
    time: '8 Feb',
    snippet: 'Ok, I like it. 👍',
    online: false
  },
  {
    id: 7,
    name: 'Carol Maier',
    initials: 'CM',
    avatar: 'https://i.pravatar.cc/44?img=6',
    time: '12 Feb',
    snippet: 'Send a pic.!',
    online: false
  },
])

const filteredThreads = computed(() => {
  const q = query.value.toLowerCase().trim()
  return threads.value.filter(t => !q || t.name.toLowerCase().includes(q) || t.snippet.toLowerCase().includes(q))
})

const filteredContactos = computed(() => {
  const q = query.value.toLowerCase().trim()
  return contactos.value.filter(c =>
    !q ||
    c.nombre.toLowerCase().includes(q) ||
    c.apellidos.toLowerCase().includes(q) ||
    c.numero_celular.includes(q)
  )
})

const filteredContactosForSelection = computed(() => {
  const q = searchContactos.value.toLowerCase().trim()
  return contactos.value.filter(c =>
    !q ||
    c.nombre.toLowerCase().includes(q) ||
    c.apellidos.toLowerCase().includes(q) ||
    c.numero_celular.includes(q)
  )
})

const messages = ref<Msg[]>([
  {
    id: 1,
    text: 'Have a nice day !',
    time: '11:10pm',
    mine: false,
    avatar: 'https://i.pravatar.cc/32?img=7',
    initials: 'MS'
  },
  {
    id: 2,
    text: "Command was run with root privileges. I'm sure about that.",
    time: '',
    mine: false,
    avatar: 'https://i.pravatar.cc/32?img=7',
    initials: 'MS'
  },
  {
    id: 3,
    text: 'ok',
    time: '11:10pm',
    mine: false,
    avatar: 'https://i.pravatar.cc/32?img=7',
    initials: 'MS'
  },
  {
    id: 4,
    text: "Thanks for your message David. I thought I'm alone with this issue. Please, 👍 the issue to support it :)",
    time: '12:35pm',
    mine: true,
    myAvatar: 'https://i.pravatar.cc/32?img=8',
    myInitials: 'ME'
  },
  {
    id: 5,
    text: "Sorry, I just back !",
    time: '',
    mine: false,
    avatar: 'https://i.pravatar.cc/32?img=7',
    initials: 'MS'
  },
  {
    id: 6,
    text: 'It seems like you are from Mac OS world. There is no /Users/ folder on linux 😂',
    time: '11:15am',
    mine: false,
    avatar: 'https://i.pravatar.cc/32?img=7',
    initials: 'MS'
  },
  {
    id: 7,
    text: 'Good Morning!',
    time: '',
    mine: true,
    myAvatar: 'https://i.pravatar.cc/32?img=8',
    myInitials: 'ME'
  },
  {
    id: 8,
    text: 'There are many variations of passages of Lorem Ipsum available.',
    time: '9:02am',
    mine: true,
    myAvatar: 'https://i.pravatar.cc/32?img=8',
    myInitials: 'ME'
  },
])

const scrollArea = ref<HTMLElement | null>(null)

const scrollToBottom = () => {
  requestAnimationFrame(() => {
    const el = scrollArea.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

const selectThread = async (thread: Thread) => {
  try {
    await selectChatThread(thread)
  } catch (err) {
    console.error('Error selecting thread:', err)
  }
}

const loadContactos = async () => {
  try {
    loadingContactos.value = true
    const response = await contactService.getAll({ page_size: 50 })
    contactos.value = response.results || []
  } catch (err) {
    console.error('Error loading contactos:', err)
  } finally {
    loadingContactos.value = false
  }
}

const selectContactSingle = async (contacto: Contact) => {
  try {
    selectedContact.value = contacto
    selectedContactIds.value = []  // Limpiar selección múltiple
    // Cargar historial de mensajes
    const historial = await contactService.getContactMessages(contacto.id)
    messages.value = historial.map((msg: ContactMessage) => ({
      id: msg.id,
      text: msg.mensaje,
      time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mine: msg.direccion === 'out',
      avatar: msg.direccion === 'in' ? 'https://i.pravatar.cc/32?img=7' : undefined,
      initials: msg.direccion === 'in' ? getInitials(contacto.nombre, contacto.apellidos) : undefined,
      myAvatar: msg.direccion === 'out' ? 'https://i.pravatar.cc/32?img=8' : undefined,
      myInitials: msg.direccion === 'out' ? 'ME' : undefined
    }))
    scrollToBottom()
  } catch (err) {
    console.error('Error selecting contact:', err)
  }
}

const getInitials = (nombre?: string, apellidos?: string): string => {
  const n = (nombre || '').charAt(0).toUpperCase()
  const a = (apellidos || '').charAt(0).toUpperCase()
  return (n + a) || '?'
}

const isContactSelected = (contactId: string): boolean => {
  return selectedContactIds.value.includes(contactId)
}

const toggleContact = (contacto: Contact) => {
  const index = selectedContactIds.value.indexOf(contacto.id)
  if (index > -1) {
    selectedContactIds.value.splice(index, 1)
  } else {
    selectedContactIds.value.push(contacto.id)
  }
}

const closeContactSelectionModal = () => {
  showContactSelectionModal.value = false
  searchContactos.value = ''
}

const goToMessageStep = () => {
  showContactSelectionModal.value = false
  showMessageModal.value = true
}

const goBackToContactSelection = () => {
  showMessageModal.value = false
  showContactSelectionModal.value = true
}

const closeMessageModal = () => {
  showMessageModal.value = false
  bulkMessage.value = ''
  selectedContactIds.value = []
  searchContactos.value = ''
}

const sendBulkMessage = async () => {
  if (!bulkMessage.value.trim() || selectedContactIds.value.length === 0) return

  try {
    isLoadingBulk.value = true
    const response = await contactService.sendBulkMessage({
      contact_ids: selectedContactIds.value,
      mensaje: bulkMessage.value
    })

    console.log('Mensajes enviados:', response)

    // Mostrar confirmación
    alert(`✓ Mensaje enviado a ${response.success} contacto(s)`)
    if (response.failed > 0) {
      alert(`⚠ ${response.failed} contacto(s) fallaron`)
    }

    // Limpiar estado y cerrar modales
    closeMessageModal()

  } catch (err) {
    console.error('Error enviando mensaje masivo:', err)
    error.value = 'Error al enviar mensajes masivos'
  } finally {
    isLoadingBulk.value = false
  }
}

const closeImportModal = () => {
  showImportModal.value = false
  selectedFile.value = null
  importPreview.value = []
}

const fileInput = ref<HTMLInputElement>()

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    selectedFile.value = file
    await parseFile(file)
  }
}

const handleDrop = async (event: DragEvent) => {
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    selectedFile.value = file
    await parseFile(file)
  }
}

const parseFile = async (file: File) => {
  try {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        let contacts: ImportContact[] = []

        if (file.name.endsWith('.csv')) {
          // Parse CSV
          const text = data as string
          const lines = text.split('\n')
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase())

          for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() === '') continue
            const values = lines[i].split(',').map(v => v.trim())
            const contact: Record<string, string> = {}

            headers.forEach((header, idx) => {
              contact[header] = values[idx] || ''
            })

            if (contact.nombre && contact.apellidos && contact.numero_celular) {
              contacts.push({
                nombre: contact.nombre,
                apellidos: contact.apellidos,
                numero_celular: contact.numero_celular,
                email: contact.email,
                notas: contact.notas
              })
            }
          }
        } else {
          // Parse XLSX
          const workbook = XLSX.read(data, { type: 'array' })
          const worksheet = workbook.Sheets[workbook.SheetNames[0]]
          const jsonData = XLSX.utils.sheet_to_json(worksheet) as Array<Record<string, unknown>>

          contacts = jsonData
            .filter((row) => {
              return row.nombre && row.apellidos && row.numero_celular
            })
            .map((row) => ({
              nombre: String(row.nombre || ''),
              apellidos: String(row.apellidos || ''),
              numero_celular: String(row.numero_celular || ''),
              email: row.email ? String(row.email) : undefined,
              notas: row.notas ? String(row.notas) : undefined
            }))
        }

        // Mostrar primeros 5 registros
        importPreview.value = contacts.slice(0, 5)
        console.log(`Total contactos a importar: ${contacts.length}`)
      } catch (err) {
        console.error('Error al procesar archivo:', err)
        alert('Error al procesar el archivo. Verifica el formato.')
        selectedFile.value = null
      }
    }
    reader.readAsArrayBuffer(file)
  } catch (err) {
    console.error('Error al leer archivo:', err)
    alert('Error al leer el archivo')
  }
}

const confirmImportContacts = async () => {
  if (!selectedFile.value) return

  try {
    isLoadingImport.value = true

    // Leer archivo nuevamente para obtener todos los datos
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const data = e.target?.result
        let contacts: ImportContact[] = []

        if (selectedFile.value!.name.endsWith('.csv')) {
          const text = data as string
          const lines = text.split('\n')
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase())

          for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() === '') continue
            const values = lines[i].split(',').map(v => v.trim())
            const contact: Record<string, string> = {}

            headers.forEach((header, idx) => {
              contact[header] = values[idx] || ''
            })

            if (contact.nombre && contact.apellidos && contact.numero_celular) {
              contacts.push({
                nombre: contact.nombre,
                apellidos: contact.apellidos,
                numero_celular: contact.numero_celular,
                email: contact.email,
                notas: contact.notas
              })
            }
          }
        } else {
          const workbook = XLSX.read(data, { type: 'array' })
          const worksheet = workbook.Sheets[workbook.SheetNames[0]]
          const jsonData = XLSX.utils.sheet_to_json(worksheet) as Array<Record<string, unknown>>

          contacts = jsonData
            .filter((row) => {
              return row.nombre && row.apellidos && row.numero_celular
            })
            .map((row) => ({
              nombre: String(row.nombre || ''),
              apellidos: String(row.apellidos || ''),
              numero_celular: String(row.numero_celular || ''),
              email: row.email ? String(row.email) : undefined,
              notas: row.notas ? String(row.notas) : undefined
            }))
        }

        // Enviar al backend
        const response = await contactService.importContactsBulk(contacts)

        alert(`✓ ${response.created} contacto(s) importado(s) exitosamente`)
        if (response.updated > 0) {
          alert(`ℹ ${response.updated} contacto(s) actualizado(s)`)
        }
        if (response.errors > 0) {
          alert(`⚠ ${response.errors} contacto(s) con error`)
        }

        // Recargar lista de contactos
        await loadContactos()

        // Cerrar modal
        closeImportModal()
      } catch (err) {
        console.error('Error importando contactos:', err)
        alert('Error al importar contactos')
      } finally {
        isLoadingImport.value = false
      }
    }
    reader.readAsArrayBuffer(selectedFile.value)
  } catch (err) {
    console.error('Error en confirmImportContacts:', err)
    alert('Error al procesar la importación')
    isLoadingImport.value = false
  }
}

onMounted(() => {
  // Select first thread by default
  if (threads.value.length > 0 && activeTab.value === 'messages') {
    selectThread(threads.value[0])
  }
  // Load contactos
  loadContactos()
  scrollToBottom()
})

watch(messages, scrollToBottom, { deep: true })

const sendIndividualMessage = async () => {
  if (!draftContact.value.trim() || !selectedContact.value) return

  try {
    isLoading.value = true
    const messageText = draftContact.value.trim()

    // Enviar mensaje a contacto individual
    await contactService.sendMessage({
      contact_id: selectedContact.value.id,
      mensaje: messageText
    })

    // Agregar mensaje a la UI
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    messages.value.push({
      id: Date.now(),
      text: messageText,
      time: timeStr,
      mine: true,
      myAvatar: 'https://i.pravatar.cc/32?img=8',
      myInitials: 'ME'
    })

    // Scroll al último mensaje
    scrollToBottom()

    // Limpiar input
    draftContact.value = ''
  } catch (err) {
    console.error('Error sending individual message:', err)
    error.value = 'Error al enviar mensaje'
  } finally {
    isLoading.value = false
  }
}

async function send() {
  if (!draft.value.trim()) return

  try {
    const messageText = draft.value.trim()

    if (activeTab.value === 'contactos' && selectedContact.value) {
      // Enviar mensaje a contacto
      await contactService.sendMessage({
        contact_id: selectedContact.value.id,
        mensaje: messageText
      })

      // Agregar mensaje a la UI
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      messages.value.push({
        id: Date.now(),
        text: messageText,
        time: timeStr,
        mine: true,
        myAvatar: 'https://i.pravatar.cc/32?img=8',
        myInitials: 'ME'
      })
    } else {
      // Enviar mensaje a thread (chat session)
      await sendMessage(messageText, messages.value)
    }

    draft.value = ''
  } catch (err) {
    console.error('Error sending message:', err)
  }
}
</script>

 <style scoped>
:root {
  --bg: #f7f9fb;
  --card: #ebebeb;
  --muted: #6b7280;
  --text: #0f172a;
  --primary: #16a34a;
  --primary-600: #22c55e;
  --border: #e5e7eb;
  --sidebar: #ffffff;
  --online: #10b981;
  --selected: #e9f7ef;
}

* {
  box-sizing: border-box;
}

.chat-app {
  display: grid;
  grid-template-columns: 340px 1fr;
  height: 80vh;
  background: #f7f9fb;
  color:#0f172a;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Sidebar */
.sidebar {
  background: #fff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
}

.sidebar__header {
  padding: 20px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.tabs {
  display: flex;
  gap: 0;
  margin-bottom: 16px;
  position: relative;
}

.tab {
  background: transparent;
  border: 0;
  padding: 12px 16px;
  font-weight: 600;
  font-size: 14px;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.tab.active {
  color:#0f172a;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #16a34a;
  border-radius: 1px;
}

.search {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #9ca3af;
  z-index: 1;
}

.search input {
  width: 100%;
  padding: 12px 12px 12px 40px;
  background: #f7f9fb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  outline: 0;
  font-size: 14px;
  transition: all 0.2s ease;
}

.search input:focus {
  border-color: #16a34a;
  background: #ebebeb;
}

.thread-list {
  list-style: none;
  margin: 0;
  padding: 8px;
  overflow: auto;
  flex: 1;
}

.thread {
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  align-items: center;
  transition: all 0.2s ease;
  margin-bottom: 2px;
}

.thread:hover {
  background: rgba(0, 0, 0, 0.02);
}

.thread.selected {
  background: #e9f7ef;
}

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #ddd;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: #334155;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar.-md {
  width: 40px;
  height: 40px;
}

.avatar.-sm {
  width: 32px;
  height: 32px;
  font-size: 10px;
}

.avatar.-sm.-me {
  background: #d1fae5;
  color: #065f46;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.online-dot {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 12px;
  height: 12px;
  border: 2px solid #ebebeb;
  background: #10b981;
  border-radius: 50%;
}

.thread__main {
  flex: 1;
  min-width: 0;
}

.thread__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.thread .name {
  font-weight: 600;
  font-size: 14px;
  color:#0f172a;
}

.thread .time {
  font-size: 12px;
  color: #6b7280;
  white-space: nowrap;
}

.thread__bottom {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
}

.snippet {
  color: #6b7280;
  font-size: 13px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  flex: 1;
}

.badge {
  background: #10b981;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  border-radius: 10px;
  padding: 2px 6px;
  min-width: 18px;
  text-align: center;
  flex-shrink: 0;
}

/* Conversation */
.conversation {
  display: flex;
  flex-direction: column;
  background: #fff;
}

/* Toolbar para Contactos */
.contacts-toolbar {
  display: flex;
  gap: 12px;
  padding: 12px 20px;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border-bottom: 2px solid #86efac;
  align-items: center;
  flex-wrap: wrap;
}

.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 40px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.btn-send-bulk {
  background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%);
  color: white;
}

.btn-send-bulk:hover {
  background: linear-gradient(135deg, #15803d 0%, #16a34a 100%);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
}

.btn-send-bulk:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(22, 163, 74, 0.2);
}

.btn-import {
  background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%);
  color: white;
}

.btn-import:hover {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-import:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
}

.btn-icon {
  font-size: 16px;
}

.btn-label {
  display: inline-block;
}

/* Responsive para toolbar */
@media (max-width: 768px) {
  .contacts-toolbar {
    padding: 10px 12px;
    gap: 8px;
  }

  .toolbar-btn {
    padding: 8px 14px;
    font-size: 12px;
    min-height: 36px;
  }

  .btn-label {
    display: none;
  }
}

.conv__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
}

.conv__title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.conv__title .name {
  font-weight: 600;
  font-size: 16px;
}

.lastseen {
  color: #6b7280;
  font-size: 12px;
}

.conv__actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  border: 1px solid #e5e7eb;
  background: #ffffff;
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s ease;
  min-width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover {
  background: #f7f9fb;
}

.messages {
  flex: 1;
  padding: 20px;
  overflow: auto;
  background: #f7f9fb;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.message-row {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  max-width: 100%;
}

.message-row.left {
  justify-content: flex-start;
}

.message-row.right {
  justify-content: flex-end;
}

.message-row.info {
  justify-content: flex-end;
  margin-bottom: 16px;
}

.message-row.info span {
  background: #16a34a;
  color: #fff;
  padding: 8px 12px;
  border-radius: 14px;
  font-size: 13px;
  font-weight: 500;
}

.bubble {
  max-width: 60%;
  padding: 12px 16px;
  border-radius: 18px;
  position: relative;
  word-wrap: break-word;
}

.bubble p {
  margin: 0 0 4px 0;
  line-height: 1.4;
  font-size: 14px;
}

.bubble time {
  font-size: 11px;
  opacity: 0.7;
}

.bubble--mine {
  background: #16a34a;
  color: #fff;
  border-bottom-right-radius: 4px;
  box-shadow: -3px 5px 6px 2px rgb(0 0 0 / 26%);
}

.bubble--mine time {
  color: rgba(255, 255, 255, 0.8);
}

.bubble--theirs {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-bottom-left-radius: 4px;
  box-shadow: -3px 5px 6px 2px rgb(0 0 0 / 26%);
}

.bubble--theirs time {
  color: #6b7280;
}

/* Composer */
.composer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #ebebeb;
  position: relative;
}

.error-message {
  position: absolute;
  top: -30px;
  left: 20px;
  right: 20px;
  background: #fee;
  color: #c33;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  border: 1px solid #fcc;
}

.composer input {
  flex: 1;
  border: 1px solid #e5e7eb;
  background: #f7f9fb;
  padding: 12px 16px;
  border-radius: 24px;
  outline: 0;
  font-size: 14px;
  transition: all 0.2s ease;
}

.composer input:focus {
  border-color: #16a34a;
  background: #ebebeb;
}

.composer .ghost {
  background: transparent;
  border: 0;
  font-size: 18px;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.composer .ghost:hover {
  background: #f7f9fb;
}

.composer button:disabled,
.composer input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send {
  background: #16a34a;
  color: #fff;
  border: 0;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.2s ease;
}

.send:hover:not(:disabled) {
  background: var(--primary-600);
  transform: scale(1.05);
}

.send:disabled {
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 960px) {
  .chat-app {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }
}

/* Scrollbar */
.thread-list::-webkit-scrollbar,
.messages::-webkit-scrollbar {
  width: 4px;
}

.thread-list::-webkit-scrollbar-track,
.messages::-webkit-scrollbar-track {
  background: transparent;
}

.thread-list::-webkit-scrollbar-thumb,
.messages::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 2px;
}

.thread-list::-webkit-scrollbar-thumb:hover,
.messages::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.2);
}

/* Spinner */
.spinner {
  padding: 20px;
  text-align: center;
  color: #6b7280;
  font-size: 14px;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  animation: modalPopIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-large {
  max-width: 600px;
}

@keyframes modalPopIn {
  from {
    opacity: 0;
    transform: scale(0.7) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f3f4f6;
  color: #0f172a;
}

.modal-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

/* Modal 1: Selección de Contactos */
.search-modal {
  position: relative;
  margin-bottom: 16px;
}

.search-icon-modal {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #9ca3af;
  z-index: 1;
}

.search-input-modal {
  width: 100%;
  padding: 12px 12px 12px 40px;
  background: #f7f9fb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  outline: none;
  font-size: 14px;
  transition: all 0.2s ease;
}

.search-input-modal:focus {
  border-color: #16a34a;
  background: white;
}

.contacts-selection {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 350px;
  overflow-y: auto;
  margin-bottom: 16px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
}

.contact-selection-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.contact-selection-item:hover {
  background: #f7f9fb;
  border-color: #16a34a;
}

.contact-selection-item.selected {
  background: #e9f7ef;
  border-color: #16a34a;
}

.checkbox-modal {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
}

.contact-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #16a34a;
}

.contact-info {
  flex: 1;
}

.contact-info .name {
  font-weight: 600;
  font-size: 14px;
  color: #0f172a;
}

.contact-info .phone {
  font-size: 12px;
  color: #6b7280;
  margin-top: 2px;
}

.selected-count {
  text-align: center;
  padding: 12px;
  background: #e9f7ef;
  border-radius: 8px;
  font-weight: 600;
  color: #065f46;
  font-size: 14px;
}

/* Modal 2: Escribir Mensaje */
.selected-contacts-preview {
  margin-bottom: 20px;
}

.selected-contacts-preview h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}

.contacts-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.contact-tag {
  background: #e9f7ef;
  color: #065f46;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
}

.message-input-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}

.bulk-textarea {
  width: 100%;
  min-height: 150px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  outline: none;
  transition: all 0.2s ease;
}

.bulk-textarea:focus {
  border-color: #16a34a;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
}

.char-count {
  text-align: right;
  font-size: 12px;
  color: #6b7280;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-back {
  background: #f3f4f6;
  color: #0f172a;
  border: 1px solid #e5e7eb;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-back:hover {
  background: #e5e7eb;
}

.btn-next {
  background: #16a34a;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-next:hover:not(:disabled) {
  background: #22c55e;
  transform: translateY(-2px);
}

.btn-next:disabled {
  background: #d1d5db;
  cursor: not-allowed;
  opacity: 0.6;
}

.btn-cancel {
  background: #f3f4f6;
  color: #0f172a;
  border: 1px solid #e5e7eb;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-send {
  background: #16a34a;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-send:hover:not(:disabled) {
  background: #22c55e;
  transform: translateY(-2px);
}

.btn-send:disabled {
  background: #d1d5db;
  cursor: not-allowed;
  opacity: 0.6;
}

.send-bulk {
  background: #16a34a;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;
}

.send-bulk:hover {
  background: #22c55e;
}

/* Estilos para modal de importación */
.import-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.instructions {
  list-style: none;
  padding: 0;
  margin: 0;
}

.instructions li {
  padding: 10px;
  background: #f0f9ff;
  border-left: 3px solid #3b82f6;
  margin-bottom: 8px;
  font-size: 13px;
  line-height: 1.5;
}

.instructions code {
  background: #e0e7ff;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  color: #4f46e5;
}

.upload-area {
  border: 2px dashed #3b82f6;
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #f0f9ff;
}

.upload-area:hover {
  border-color: #2563eb;
  background: #e0f2fe;
}

.upload-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  color: #3b82f6;
}

.upload-text {
  margin: 0;
  font-size: 14px;
  color: #1e3a8a;
}

.upload-text strong {
  display: block;
  margin-bottom: 4px;
}

.file-info {
  padding: 12px;
  background: #dbeafe;
  border-left: 3px solid #3b82f6;
  border-radius: 4px;
  font-size: 13px;
}

.file-info p {
  margin: 4px 0;
  color: #1e3a8a;
}

.import-preview {
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
}

.import-preview h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}

.preview-table {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
  max-height: 250px;
  overflow-y: auto;
}

.preview-header {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 1px;
  background: #f3f4f6;
  padding: 0;
}

.preview-header .col {
  padding: 12px;
  font-weight: 600;
  font-size: 12px;
  color: #6b7280;
  background: #f9fafb;
}

.preview-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 1px;
  background: #e5e7eb;
  padding: 0;
  border-bottom: 1px solid #e5e7eb;
}

.preview-row .col {
  padding: 12px;
  font-size: 12px;
  color: #374151;
  background: white;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-count {
  text-align: center;
  padding: 12px;
  background: #e9f7ef;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #065f46;
  margin: 0;
}
</style>
