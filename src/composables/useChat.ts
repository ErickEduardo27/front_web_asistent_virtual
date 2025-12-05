import { ref, computed } from 'vue'
import chatMessageService from '@/services/chat-message'
import chatSessionService from '@/services/chat-session'

export interface ChatThread {
  id: number
  name: string
  initials: string
  avatar?: string
  time: string
  snippet: string
  unread?: number
  online?: boolean
  sessionId?: string
}

export interface ChatMessageData {
  id: number | string
  text: string
  time: string
  mine: boolean
  avatar?: string
  initials?: string
  myAvatar?: string
  myInitials?: string
}

export function useChat() {
  const selectedThread = ref<ChatThread | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Send a chat message to the backend
   */
  const sendMessage = async (messageText: string, messages: ChatMessageData[]): Promise<void> => {
    if (!selectedThread.value?.sessionId) {
      throw new Error('No active chat session')
    }

    if (!messageText.trim()) {
      throw new Error('Message cannot be empty')
    }

    try {
      isLoading.value = true
      error.value = null

      // Save message to backend
      const savedMessage = await chatMessageService.create({
        session: selectedThread.value.sessionId,
        direction: 'out',
        message: messageText.trim(),
        sender: 'ME'
      })

      // Add message to local state
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      messages.push({
        id: savedMessage.id as unknown as number,
        text: messageText,
        time: timeStr,
        mine: true,
        myAvatar: 'https://i.pravatar.cc/32?img=8',
        myInitials: 'ME'
      })
    } catch (err) {
      console.error('Error saving message:', err)
      error.value = 'Failed to save message'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Select a thread and ensure it has a valid chat session
   */
  const selectThread = async (thread: ChatThread): Promise<void> => {
    selectedThread.value = thread
    thread.unread = undefined

    if (!thread.sessionId) {
      try {
        // Create a new chat session if one doesn't exist
        // Platform ID 1 should be adjusted based on your configuration
        const session = await chatSessionService.create({
          platform: 1,
          external_session_id: `thread_${thread.id}`,
          extra: {
            threadName: thread.name,
            threadInitials: thread.initials
          }
        })
        thread.sessionId = session.id as unknown as string
      } catch (err) {
        console.error('Error creating chat session:', err)
        /* error.value = 'Failed to create chat session' */
        throw err
      }
    }
  }

  /**
   * Clear error message
   */
  const clearError = (): void => {
    error.value = null
  }

  /**
   * Load message history for a thread
   */
  const loadMessageHistory = async (sessionId: string): Promise<ChatMessageData[]> => {
    try {
      isLoading.value = true
      const messages = await chatMessageService.getSessionHistory(sessionId)

      // Transform messages to the format expected by the UI
      return messages.map((msg: any) => ({
        id: msg.id,
        text: msg.message,
        time: msg.created_at,
        mine: msg.direction === 'out',
        avatar: msg.direction === 'in' ? 'https://i.pravatar.cc/32?img=7' : undefined,
        initials: msg.direction === 'in' ? 'MS' : undefined,
        myAvatar: msg.direction === 'out' ? 'https://i.pravatar.cc/32?img=8' : undefined,
        myInitials: msg.direction === 'out' ? 'ME' : undefined
      }))
    } catch (err) {
      console.error('Error loading message history:', err)
      error.value = 'Failed to load message history'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const isThreadSelected = computed(() => selectedThread.value !== null)
  const hasError = computed(() => error.value !== null)

  return {
    selectedThread,
    isLoading,
    error,
    isThreadSelected,
    hasError,
    sendMessage,
    selectThread,
    clearError,
    loadMessageHistory
  }
}

