import api from './api'

export interface ChatbotRequest {
  mensaje: string
  usuario?: string
  stream?: boolean
}

export interface ChatbotResponse {
  respuesta: string
}

export interface StreamChunk {
  content: string
  done: boolean
  error?: boolean
}

class GeminiService {
  private endpoint = '/chatbot_view/'

  async chat(request: ChatbotRequest): Promise<ChatbotResponse> {
    try {
      return await api.post(this.endpoint, {
        mensaje: request.mensaje,
        usuario: request.usuario || 'anonimo',
        stream: false
      })
    } catch (error) {
      console.error('Error calling chatbot:', error)
      throw error
    }
  }

  /**
   * Stream chat response using Server-Sent Events (SSE)
   */
  async *chatStream(request: ChatbotRequest): AsyncGenerator<StreamChunk, void, unknown> {
    const baseURL = api.getBaseURL()
    const token = localStorage.getItem('auth_token')
  
    try {
      const response = await fetch(`${baseURL}${this.endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Token ${token}` : '',
        },
        body: JSON.stringify({
          mensaje: request.mensaje,
          usuario: request.usuario || 'anonimo',
          stream: true
        })
      })
      console.log('response', response)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
  
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
  
      if (!reader) {
        throw new Error('No reader available')
      }
  
      let buffer = ''
  
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
  
        buffer += decoder.decode(value, { stream: true })
  
        // SEPARA POR EVENTOS COMPLETOS (SSE)
        const events = buffer.split('\n\n')
        buffer = events.pop() || ''
  
        for (const event of events) {
          if (event.startsWith('data: ')) {
            try {
              const jsonString = event.slice(6)
              const data = JSON.parse(jsonString)
  
              yield data as StreamChunk
  
              if (data.done) return
            } catch (e) {
              console.error('Error parsing SSE chunk:', e)
            }
          }
        }
      }
    } catch (error) {
      /* console.error('Error in chat stream:', error) */
      yield {
        content: 'Lo siento, hubo un error al procesar tu mensaje.',
        done: true,
        error: true
      }
    }
  }

  /**
   * Send audio to the chatbot
   * Note: This endpoint may need to be implemented in the backend
   * For now, we'll convert audio to text using Web Speech API and send as text
   */
  async processAudio(audioBlob: Blob): Promise<ChatbotResponse> {
    try {
      // For now, we'll need to transcribe the audio first
      // This is a placeholder - you may need to implement audio transcription
      // in the backend or use a service like Google Speech-to-Text
      
      // For now, return an error message indicating audio is not yet supported
      throw new Error('Audio processing not yet implemented. Please use text input.')
    } catch (error) {
      console.error('Error processing audio:', error)
      throw error
    }
  }
}

export default new GeminiService()

