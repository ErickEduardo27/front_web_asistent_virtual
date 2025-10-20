<!-- <template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Chat en Vivo</h1>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-primary">
              <i class="bi bi-people me-2"></i>
              Ver Todos
            </button>
            <button class="btn btn-primary">
              <i class="bi bi-plus-circle me-2"></i>
              Nuevo Chat
            </button>
          </div>
        </div>
        
        <div class="row">
          <div class="col-md-4">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Conversaciones Activas</h6>
              </div>
              <div class="card-body p-0">
                <div class="list-group list-group-flush">
                  <div class="list-group-item d-flex align-items-center">
                    <div class="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                      <i class="bi bi-person text-white"></i>
                    </div>
                    <div class="flex-grow-1">
                      <h6 class="mb-1">Juan Pérez</h6>
                      <small class="text-muted">Hola, necesito ayuda...</small>
                    </div>
                    <span class="badge bg-success">2</span>
                  </div>
                  <div class="list-group-item d-flex align-items-center">
                    <div class="avatar-sm bg-success rounded-circle d-flex align-items-center justify-content-center me-3">
                      <i class="bi bi-person text-white"></i>
                    </div>
                    <div class="flex-grow-1">
                      <h6 class="mb-1">María García</h6>
                      <small class="text-muted">Gracias por la ayuda</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-8">
            <div class="card">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h6 class="mb-0">Chat con Juan Pérez</h6>
                <div class="d-flex gap-2">
                  <button class="btn btn-sm btn-outline-secondary">
                    <i class="bi bi-telephone"></i>
                  </button>
                  <button class="btn btn-sm btn-outline-secondary">
                    <i class="bi bi-camera-video"></i>
                  </button>
                </div>
              </div>
              <div class="card-body" style="height: 400px; overflow-y: auto;">
                <div class="chat-messages">
                  <div class="message mb-3">
                    <div class="d-flex">
                      <div class="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-2">
                        <i class="bi bi-person text-white"></i>
                      </div>
                      <div class="flex-grow-1">
                        <div class="bg-light p-3 rounded">
                          <p class="mb-0">Hola, necesito ayuda con mi pedido</p>
                          <small class="text-muted">10:30 AM</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="message mb-3">
                    <div class="d-flex justify-content-end">
                      <div class="flex-grow-1 text-end">
                        <div class="bg-primary text-white p-3 rounded">
                          <p class="mb-0">¡Hola! Claro, te ayudo con tu pedido</p>
                          <small class="text-white-50">10:32 AM</small>
                        </div>
                      </div>
                      <div class="avatar-sm bg-success rounded-circle d-flex align-items-center justify-content-center ms-2">
                        <i class="bi bi-person-check text-white"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card-footer">
                <div class="input-group">
                  <input type="text" class="form-control" placeholder="Escribe un mensaje...">
                  <button class="btn btn-primary">
                    <i class="bi bi-send"></i>
                  </button>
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
.avatar-sm {
  width: 40px;
  height: 40px;
}

.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
 -->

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
        </nav>
        <div class="search">
          <svg viewBox="0 0 24 24" class="search-icon">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input type="text" placeholder="Searching.." v-model="query"/>
        </div>
      </header>

      <ul class="thread-list">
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
    </aside>

    <!-- Conversation -->
    <section class="conversation">
      <header class="conv__header">
        <div class="conv__title">
          <div class="avatar -md">
            <img v-if="selectedThread?.avatar" :src="selectedThread?.avatar" alt=""/>
            <div v-else>{{ selectedThread?.initials }}</div>
          </div>
          <div>
            <div class="name">{{ selectedThread?.name }}</div>
            <div class="lastseen">Last seen: 2 hours ago</div>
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
        <button class="ghost" title="Camera">📷</button>
        <button class="ghost" title="Image">🖼️</button>
        <button class="ghost" title="Attach">📎</button>
        <input v-model="draft" type="text" class="w-full" placeholder="Type something here…" @keydown.enter="send"/>
        <button class="ghost" title="Voice">🎤</button>
        <button class="send" @click="send" aria-label="Send">➤</button>
      </footer>
    </section>
  </div>
</template>
  
 <script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

type Thread = {
  id: number
  name: string
  initials: string
  avatar?: string
  time: string
  snippet: string
  unread?: number
  online?: boolean
}

type Msg = { 
  id: number
  text: string
  time: string
  mine: boolean
  avatar?: string
  initials?: string
  myAvatar?: string
  myInitials?: string
}

const query = ref('')
const activeTab = ref<'messages'|'active'>('messages')
const draft = ref('')
const infoBanner = ref('Can be verified on any platform using docker?')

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

const selectedThread = ref<Thread | null>(null)

const filteredThreads = computed(() => {
  const q = query.value.toLowerCase().trim()
  return threads.value.filter(t => !q || t.name.toLowerCase().includes(q) || t.snippet.toLowerCase().includes(q))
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

const selectThread = (thread: Thread) => {
  selectedThread.value = thread
  // Clear unread count when selecting
  thread.unread = undefined
}

onMounted(() => {
  // Select first thread by default
  if (threads.value.length > 0) {
    selectedThread.value = threads.value[0]
  }
  scrollToBottom()
})

watch(messages, scrollToBottom, { deep: true })

function send() {
  if (!draft.value.trim()) return
  messages.value.push({ 
    id: Date.now(), 
    text: draft.value.trim(), 
    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}), 
    mine: true,
    myAvatar: 'https://i.pravatar.cc/32?img=8',
    myInitials: 'ME'
  })
  draft.value = ''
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

.send:hover {
  background: var(--primary-600);
  transform: scale(1.05);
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
</style>
  