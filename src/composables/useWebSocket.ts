import { ref, onUnmounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { API_CONFIG } from '@/config/api'

export interface WebSocketMessage {
  type: string
  data?: any
  message?: string
  tickets?: any[]
}

export function useWebSocket(endpoint: string) {
  const authStore = useAuthStore()
  const ws = ref<WebSocket | null>(null)
  const isConnected = ref(false)
  const isConnecting = ref(false)
  const error = ref<string | null>(null)
  const lastMessage = ref<WebSocketMessage | null>(null)

  // Computed properties
  const connectionStatus = computed(() => {
    console.log('isConnecting.value', isConnecting.value)
    console.log('isConnecting.value', isConnected.value)
    if (isConnecting.value) return 'connecting'
    if (isConnected.value) return 'connected'
    return 'disconnected'
  })

  // Build WebSocket URL with token
  const buildWsUrl = () => {
    const baseUrl = API_CONFIG.WS_BASE_URL || 'ws://localhost:8000'
    const token = authStore.token

    if (!token) {
      throw new Error('No authentication token available')
    }
    if (!baseUrl) {
      throw new Error('WebSocket base URL not configured. Please set VITE_WS_BASE_URL in your environment file.')
    }
    return `${baseUrl}${endpoint}?token=${token}`
  }

  // Connect to WebSocket
  const connect = () => {
    if (ws.value?.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected')
      return
    }

    if (isConnecting.value) {
      console.log('WebSocket connection already in progress')
      return
    }

    try {
      isConnecting.value = true
      error.value = null

      const url = buildWsUrl()
      console.log('Connecting to WebSocket:', url)

      ws.value = new WebSocket(url)

      ws.value.onopen = () => {
        console.log('WebSocket connected')
        isConnected.value = true
        isConnecting.value = false
        error.value = null
      }

      ws.value.onmessage = (event) => {
        try {
          const data: WebSocketMessage = JSON.parse(event.data)
          lastMessage.value = data
          console.log('WebSocket message received:', data)
        } catch (err) {
          console.error('Error parsing WebSocket message:', err)
          error.value = 'Error parsing message'
        }
      }

      ws.value.onclose = (event) => {
        console.log('WebSocket closed:', event.code, event.reason)
        isConnected.value = false
        isConnecting.value = false

        // Auto-reconnect if not manually closed
        if (event.code !== 1000) {
          console.log('Attempting to reconnect in 3 seconds...')
          setTimeout(() => {
            if (!isConnected.value) {
              connect()
            }
          }, 3000)
        }
      }

      ws.value.onerror = (event) => {
        console.error('WebSocket error:', event)
        error.value = 'WebSocket connection error'
        isConnecting.value = false
      }

    } catch (err) {
      console.error('Error creating WebSocket connection:', err)
      error.value = err instanceof Error ? err.message : 'Unknown error'
      isConnecting.value = false
    }
  }

  // Disconnect from WebSocket
  const disconnect = () => {
    if (ws.value) {
      ws.value.close(1000, 'Manual disconnect')
      ws.value = null
      isConnected.value = false
      isConnecting.value = false
    }
  }

  // Send message through WebSocket
  const send = (message: any) => {
    if (ws.value?.readyState === WebSocket.OPEN) {
      ws.value.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket is not connected')
      throw new Error('WebSocket is not connected')
    }
  }

  // Cleanup on unmount
  onUnmounted(() => {
    disconnect()
  })

  return {
    ws: computed(() => ws.value),
    isConnected: computed(() => isConnected.value),
    isConnecting: computed(() => isConnecting.value),
    connectionStatus,
    error: computed(() => error.value),
    lastMessage: computed(() => lastMessage.value),
    connect,
    disconnect,
    send
  }
}
