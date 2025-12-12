<template>
  <div class="gemini-chat-container">
    <!-- Header -->
    <header class="chat-header">
      <div class="header-content">
        <div class="ai-avatar">
          <div class="avatar-circle">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="pulse-ring"></div>
        </div>
        <div class="header-info">
          <h1 class="ai-name">Mia Asistente Virtual</h1>
          <p class="ai-status" :class="{ 'thinking': isThinking, 'speaking': isSpeaking }">
            <span v-if="isThinking">Pensando...</span>
            <span v-else-if="isSpeaking">Hablando...</span>
            <span v-else>Listo para ayudarte</span>
          </p>
        </div>
      </div>
    </header>

    <!-- Messages Container -->
    <div class="messages-container" ref="messagesContainer">
      <!-- Welcome Message -->
      <div v-if="messages.length === 0" class="welcome-screen">
        <div class="welcome-content animate-fadeIn">
          <div class="welcome-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <h2>¡Hola! Soy Mia Asistente Virtual</h2>
          <p>Puedo ayudarte con preguntas, conversaciones y mucho más.</p>
          <p class="hint">Escribe un mensaje o presiona el micrófono para hablar</p>
        </div>
      </div>

      <!-- Messages -->
      <div v-for="(message, index) in messages" :key="message.id" 
           class="message-wrapper"
           :class="{ 'user-message': message.role === 'user', 'ai-message': message.role === 'assistant' }">
        
        <!-- User Message -->
        <div v-if="message.role === 'user'" class="message user animate-fadeInRight">
          <div class="message-content">
            <p v-if="message.text">{{ message.text }}</p>
            <div v-if="message.audio" class="audio-indicator">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1V23M8 5V19M16 5V19M4 9V15M20 9V15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Audio</span>
            </div>
            <span class="message-time">{{ formatTime(message.timestamp) }}</span>
          </div>
        </div>

        <!-- AI Message -->
        <div v-else class="message ai animate-fadeInLeft">
          <div class="ai-avatar-small">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
            </svg>
          </div>
          <div class="message-content">
            <!-- Message Text (shows while streaming and after) -->
            <div v-if="message.text || message.isStreaming" class="message-text-wrapper">
              <span class="message-text" v-html="formatMessage(message.text)"></span>
              <!-- Cursor effect while streaming -->
              <span v-if="message.isStreaming" class="streaming-cursor">|</span>
            </div>
            <!-- Typing Animation (only if no text yet) -->
            <div v-else class="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            
            <!-- Audio Controls for AI Response -->
            <div v-if="message.text && !message.isStreaming" class="message-actions">
              <button @click="playAudio(message)" class="action-btn" :disabled="isPlayingAudio === message.id">
                <svg v-if="isPlayingAudio !== message.id" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
                  <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
                </svg>
              </button>
            </div>
            
            <span class="message-time">{{ formatTime(message.timestamp) }}</span>
          </div>
        </div>
      </div>

      <!-- Thinking Indicator -->
      <div v-if="isThinking" class="message-wrapper ai-message">
        <div class="message ai">
          <div class="ai-avatar-small">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
            </svg>
          </div>
          <div class="message-content">
            <div class="thinking-animation">
              <div class="thinking-dot"></div>
              <div class="thinking-dot"></div>
              <div class="thinking-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="input-container">
      <div class="input-wrapper">
        <!-- Voice Recording Button -->
        <button 
          @mousedown="startRecording" 
          @mouseup="stopRecording"
          @touchstart="startRecording"
          @touchend="stopRecording"
          class="voice-btn"
          :class="{ 'recording': isRecording, 'pulsing': isRecording }"
          :disabled="isThinking || isSpeaking"
          title="Mantén presionado para grabar">
          <svg v-if="!isRecording" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 1C10.34 1 9 2.34 9 4V12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12V4C15 2.34 13.66 1 12 1Z" fill="currentColor"/>
            <path d="M19 10V12C19 15.87 15.87 19 12 19C8.13 19 5 15.87 5 12V10H3V12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12V10H19Z" fill="currentColor"/>
            <path d="M11 22H13V24H11V22Z" fill="currentColor"/>
          </svg>
          <div v-else class="recording-waves">
            <div class="wave"></div>
            <div class="wave"></div>
            <div class="wave"></div>
          </div>
        </button>

        <!-- Text Input -->
        <div class="text-input-wrapper">
          <textarea
            v-model="inputText"
            @keydown.enter.exact.prevent="sendMessage"
            @keydown.enter.shift.exact="inputText += '\n'"
            @input="handleInput"
            ref="textInput"
            class="text-input"
            placeholder="Escribe un mensaje o mantén presionado el micrófono..."
            rows="1"
            :disabled="isThinking || isSpeaking || isRecording"
          ></textarea>
          <div class="input-actions">
            <button 
              v-if="inputText.trim()"
              @click="sendMessage" 
              class="send-btn"
              :disabled="isThinking || isSpeaking || isRecording">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Recording Status -->
      <div v-if="isRecording" class="recording-status">
        <div class="recording-indicator"></div>
        <span>Grabando... {{ recordingDuration }}s</span>
        <button @click="cancelRecording" class="cancel-btn">Cancelar</button>
      </div>
    </div>

    <!-- Speaking Animation Overlay -->
    <div v-if="isSpeaking" class="speaking-overlay">
      <div class="speaking-waves">
        <div class="speaking-wave" v-for="i in 5" :key="i" :style="{ animationDelay: `${i * 0.1}s` }"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import geminiService from '@/services/gemini'
import type { ChatbotResponse } from '@/services/gemini'
import { useAuthStore } from '@/stores/auth'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  audio?: Blob
  timestamp: Date
  isStreaming?: boolean
}

const messages = ref<ChatMessage[]>([])
const inputText = ref('')
const isThinking = ref(false)
const isSpeaking = ref(false)
const isRecording = ref(false)
const isPlayingAudio = ref<string | null>(null)
const recordingDuration = ref(0)
const messagesContainer = ref<HTMLElement | null>(null)
const textInput = ref<HTMLTextAreaElement | null>(null)

let recordingInterval: number | null = null
let mediaRecorder: MediaRecorder | null = null
let audioChunks: Blob[] = []
let recognition: any = null
let speechSynthesis: SpeechSynthesis | null = null
let currentUtterance: SpeechSynthesisUtterance | null = null
const authStore = useAuthStore()

// Initialize speech recognition and synthesis
onMounted(() => {
  // Initialize Web Speech API
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'es-ES'
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      inputText.value = transcript
      sendMessage()
    }
    
    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error)
      stopRecording()
    }
  }

  speechSynthesis = window.speechSynthesis
})

onUnmounted(() => {
  if (recordingInterval) {
    clearInterval(recordingInterval)
  }
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
  if (currentUtterance) {
    speechSynthesis?.cancel()
  }
})

// Auto-resize textarea
const handleInput = () => {
  if (textInput.value) {
    textInput.value.style.height = 'auto'
    textInput.value.style.height = `${Math.min(textInput.value.scrollHeight, 120)}px`
  }
}

// Format message with markdown-like support
const formatMessage = (text: string): string => {
  if (!text) return ''
  
  // Simple formatting
  let formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>')
  
  return formatted
}

// Format time
const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

// Scroll to bottom
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

// Start recording audio
const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    mediaRecorder = new MediaRecorder(stream)
    audioChunks = []
    
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data)
      }
    }
    
    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' })
      await sendAudioMessage(audioBlob)
      
      // Stop all tracks
      stream.getTracks().forEach(track => track.stop())
    }
    
    mediaRecorder.start()
    isRecording.value = true
    recordingDuration.value = 0
    
    // Start duration counter
    recordingInterval = window.setInterval(() => {
      recordingDuration.value++
    }, 1000)
    
    // Also start speech recognition if available
    if (recognition) {
      recognition.start()
    }
  } catch (error) {
    console.error('Error starting recording:', error)
    alert('No se pudo acceder al micrófono. Por favor, verifica los permisos.')
  }
}

// Stop recording
const stopRecording = () => {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
  
  if (recognition && recognition.state !== 'stopped') {
    recognition.stop()
  }
  
  if (recordingInterval) {
    clearInterval(recordingInterval)
    recordingInterval = null
  }
  
  isRecording.value = false
  recordingDuration.value = 0
}

// Cancel recording
const cancelRecording = () => {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
  
  if (recognition && recognition.state !== 'stopped') {
    recognition.stop()
  }
  
  if (recordingInterval) {
    clearInterval(recordingInterval)
    recordingInterval = null
  }
  
  isRecording.value = false
  recordingDuration.value = 0
  audioChunks = []
}

// Send audio message
const sendAudioMessage = async (audioBlob: Blob) => {
  const message: ChatMessage = {
    id: Date.now().toString(),
    role: 'user',
    text: '',
    audio: audioBlob,
    timestamp: new Date()
  }
  
  messages.value.push(message)
  scrollToBottom()
  
  // Convert audio to text and send
  try {
    // Here you would send the audio to your backend/Gemini API
    // For now, we'll simulate it
    await processAudioWithGemini(audioBlob)
  } catch (error) {
    console.error('Error processing audio:', error)
    addAIMessage('Lo siento, hubo un error al procesar tu audio.')
  }
}

/* const sendMessageWithStream = async () => {
  const evt = new EventSource("http://localhost:8000/api/ejercicio-stream/");

  evt.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log("Recibido:", data);
  };

  evt.onerror = () => {
    console.log("Stream cerrado");
  };
} */

// Send text message
const sendMessage = async () => {
  /* sendMessageWithStream(); */
  const text = inputText.value.trim()
  if (!text || isThinking.value || isSpeaking.value) return
  
  // Add user message
  const userMessage: ChatMessage = {
    id: Date.now().toString(),
    role: 'user',
    text: text,
    timestamp: new Date()
  }
  console.log('userMessage', userMessage)
  messages.value.push(userMessage)
  inputText.value = ''
  if (textInput.value) {
    textInput.value.style.height = 'auto'
  }
  scrollToBottom()
  
  // Process with Gemini
  await processMessageWithGemini(text)
}

// Process message with Gemini (with streaming)
const processMessageWithGemini = async (text: string) => {
  isThinking.value = true
  scrollToBottom()
  
  try {
    // Create streaming message
    const aiMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      text: '',
      timestamp: new Date(),
      isStreaming: true
    }
    
    messages.value.push(aiMessage)
    scrollToBottom()
    
    // Get user ID from auth store
    const userId = authStore.user?.id?.toString() || authStore.user?.email || 'anonimo'
    
    // Get message index for updates
    const messageIndex = messages.value.findIndex(m => m.id === aiMessage.id)
    
    // Stream response from chatbot
    let fullResponse = ''
    
    try {
      for await (const chunk of geminiService.chatStream({
        mensaje: text,
        usuario: userId,
        stream: true
      })) {
        if (chunk.error) {
          throw new Error(chunk.content)
        }
        
        if (chunk.content) {
          fullResponse += chunk.content
          console.log('fullResponse', fullResponse)
          // Update message in real-time
          if (messageIndex !== -1) {
            messages.value[messageIndex].text = fullResponse
            // Keep streaming flag true while receiving chunks
            messages.value[messageIndex].isStreaming = true
            scrollToBottom()
          }
        }
        
        if (chunk.done) {
          // Streaming complete
          if (messageIndex !== -1) {
            messages.value[messageIndex].isStreaming = false
          }
          
          // Speak the complete response
          if (fullResponse) {
            speakText(fullResponse)
          }
          break
        }
      }
    } catch (streamError) {
      console.error('Error in stream:', streamError)
      // Fallback to non-streaming if streaming fails
      /* const response = await geminiService.chat({
        mensaje: text,
        usuario: userId
      }) as ChatbotResponse
      
      const responseText = response.respuesta || 'Lo siento, no pude procesar tu mensaje.'
      
      if (messageIndex !== -1) {
        messages.value[messageIndex].text = responseText
        messages.value[messageIndex].isStreaming = false
      }
      
      speakText(responseText) */
    }
    
  } catch (error) {
    console.error('Error calling chatbot:', error)
    addAIMessage('Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.')
  } finally {
    isThinking.value = false
    scrollToBottom()
  }
}

// Process audio with Gemini
const processAudioWithGemini = async (audioBlob: Blob) => {
  isThinking.value = true
  
  try {
    // For now, audio processing will use speech recognition
    // The transcribed text will be sent to the chatbot
    // If speech recognition already provided the text, use it
    if (inputText.value.trim()) {
      // Text was already transcribed by speech recognition
      await processMessageWithGemini(inputText.value.trim())
      inputText.value = ''
    } else {
      // If no text was transcribed, show error
      addAIMessage('No se pudo transcribir el audio. Por favor, intenta de nuevo o escribe tu mensaje.')
    }
  } catch (error) {
    console.error('Error processing audio:', error)
    addAIMessage('Lo siento, hubo un error al procesar tu audio. Por favor, intenta escribir tu mensaje.')
  } finally {
    isThinking.value = false
  }
}

// Add AI message
const addAIMessage = (text: string) => {
  const message: ChatMessage = {
    id: Date.now().toString(),
    role: 'assistant',
    text: text,
    timestamp: new Date()
  }
  
  messages.value.push(message)
  scrollToBottom()
}

// Speak text
const speakText = (text: string) => {
  if (!speechSynthesis) return
  
  // Cancel any ongoing speech
  speechSynthesis.cancel()
  
  isSpeaking.value = true
  
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'es-ES'
  utterance.rate = 0.9
  utterance.pitch = 1
  utterance.volume = 1
  
  utterance.onend = () => {
    isSpeaking.value = false
    currentUtterance = null
  }
  
  utterance.onerror = () => {
    isSpeaking.value = false
    currentUtterance = null
  }
  
  currentUtterance = utterance
  speechSynthesis.speak(utterance)
}

// Play audio for message
const playAudio = (message: ChatMessage) => {
  if (isPlayingAudio.value === message.id) {
    speechSynthesis?.cancel()
    isPlayingAudio.value = null
    isSpeaking.value = false
    return
  }
  
  speakText(message.text)
  isPlayingAudio.value = message.id
}
</script>

<style scoped>
.gemini-chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f8f9fa;
  position: relative;
  overflow: hidden;
}

/* Header */
.chat-header {
  background: #ffffff;
  border-bottom: 1px solid #e8eaed;
  padding: 1rem 1.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.ai-avatar {
  position: relative;
  width: 48px;
  height: 48px;
}

.avatar-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #4285f4;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  position: relative;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(66, 133, 244, 0.2);
}

.avatar-circle svg {
  width: 28px;
  height: 28px;
}

.pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid rgba(66, 133, 244, 0.4);
  animation: pulse-ring 2s ease-out infinite;
}

@keyframes pulse-ring {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.5);
    opacity: 0;
  }
}

.header-info {
  flex: 1;
}

.ai-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
}

.ai-status {
  font-size: 0.875rem;
  color: #666;
  margin: 0.25rem 0 0 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ai-status.thinking::before,
.ai-status.speaking::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4285f4;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Messages Container */
.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 2rem 1.5rem;
  scroll-behavior: smooth;
}

.messages-container::-webkit-scrollbar {
  width: 8px;
}

.messages-container::-webkit-scrollbar-track {
  background: transparent;
}

.messages-container::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.messages-container::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* Welcome Screen */
.welcome-screen {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
}

.welcome-content {
  text-align: center;
  color: #202124;
  max-width: 500px;
}

.welcome-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  color: #4285f4;
  opacity: 0.9;
}

.welcome-icon svg {
  width: 100%;
  height: 100%;
}

.welcome-content h2 {
  font-size: 2rem;
  margin: 0 0 1rem 0;
  font-weight: 600;
}

.welcome-content p {
  font-size: 1.125rem;
  margin: 0.5rem 0;
  opacity: 0.9;
}

.welcome-content .hint {
  font-size: 0.875rem;
  opacity: 0.7;
  margin-top: 1rem;
}

/* Messages */
.message-wrapper {
  margin-bottom: 1.5rem;
  animation: fadeIn 0.3s ease-out;
}

.message {
  display: flex;
  gap: 0.75rem;
  max-width: 85%;
  animation: fadeIn 0.3s ease-out;
}

.message.user {
  margin-left: auto;
  flex-direction: row-reverse;
}

.message.ai {
  margin-right: auto;
}

.message-content {
  background: white;
  padding: 1rem 1.25rem;
  border-radius: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.message.user .message-content {
  background: #4285f4;
  color: white;
  border-bottom-right-radius: 0.25rem;
}

.message.ai .message-content {
  border-bottom-left-radius: 0.25rem;
}

.message-text-wrapper {
  display: inline-block;
  line-height: 1.6;
}

.message-text {
  display: inline;
  line-height: 1.6;
  color: #1a1a1a;
}

.message.user .message-text {
  color: white;
}

.message-text code {
  background: rgba(0, 0, 0, 0.1);
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
}

/* Streaming Cursor */
.streaming-cursor {
  display: inline-block;
  width: 2px;
  height: 1.2em;
  background: #4285f4;
  margin-left: 2px;
  animation: cursor-blink 1s ease-in-out infinite;
  vertical-align: middle;
}

@keyframes cursor-blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}

.message-time {
  font-size: 0.75rem;
  opacity: 0.6;
  margin-top: 0.5rem;
  display: block;
}

/* AI Avatar Small */
.ai-avatar-small {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #4285f4;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(66, 133, 244, 0.2);
}

.ai-avatar-small svg {
  width: 18px;
  height: 18px;
}

/* Typing Indicator */
.typing-indicator {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 0;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4285f4;
  animation: typing-bounce 1.4s ease-in-out infinite;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing-bounce {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.7;
  }
  30% {
    transform: translateY(-10px);
    opacity: 1;
  }
}

/* Thinking Animation */
.thinking-animation {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 0;
}

.thinking-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4285f4;
  animation: thinking-pulse 1.5s ease-in-out infinite;
}

.thinking-dot:nth-child(2) {
  animation-delay: 0.3s;
}

.thinking-dot:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes thinking-pulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}

/* Message Actions */
.message-actions {
  margin-top: 0.75rem;
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: rgba(66, 133, 244, 0.1);
  color: #4285f4;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(66, 133, 244, 0.15);
  transform: scale(1.1);
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn svg {
  width: 16px;
  height: 16px;
}

/* Audio Indicator */
.audio-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  margin: 0.5rem 0;
}

.audio-indicator svg {
  width: 20px;
  height: 20px;
}

/* Input Container */
.input-container {
  background: #ffffff;
  border-top: 1px solid #e8eaed;
  padding: 1rem 1.5rem;
  position: sticky;
  bottom: 0;
  z-index: 100;
  box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.05);
}

.input-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
}

/* Voice Button */
.voice-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: #4285f4;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(66, 133, 244, 0.3);
}

.voice-btn:hover:not(:disabled) {
  transform: scale(1.05);
  background: #3367d6;
  box-shadow: 0 4px 12px rgba(66, 133, 244, 0.4);
}

.voice-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.voice-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.voice-btn.recording {
  background: #ea4335;
  animation: recording-pulse 1s ease-in-out infinite;
}

@keyframes recording-pulse {
  0%, 100% {
    box-shadow: 0 2px 8px rgba(234, 67, 53, 0.4);
  }
  50% {
    box-shadow: 0 4px 16px rgba(234, 67, 53, 0.6);
  }
}

.voice-btn svg {
  width: 24px;
  height: 24px;
}

.recording-waves {
  display: flex;
  gap: 3px;
  align-items: center;
}

.wave {
  width: 4px;
  height: 20px;
  background: white;
  border-radius: 2px;
  animation: wave-animation 1s ease-in-out infinite;
}

.wave:nth-child(2) {
  animation-delay: 0.1s;
}

.wave:nth-child(3) {
  animation-delay: 0.2s;
}

@keyframes wave-animation {
  0%, 100% {
    transform: scaleY(0.5);
    opacity: 0.7;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

/* Text Input */
.text-input-wrapper {
  flex: 1;
  position: relative;
  background: #f1f3f4;
  border-radius: 24px;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.text-input-wrapper:focus-within {
  border-color: #4285f4;
  background: white;
  box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
}

.text-input {
  flex: 1;
  border: none;
  background: transparent;
  resize: none;
  font-size: 1rem;
  line-height: 1.5;
  max-height: 120px;
  overflow-y: auto;
  font-family: inherit;
  color: #1a1a1a;
}

.text-input:focus {
  outline: none;
}

.text-input::placeholder {
  color: #999;
}

.input-actions {
  display: flex;
  align-items: center;
}

.send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #4285f4;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.send-btn:hover:not(:disabled) {
  transform: scale(1.1);
  background: #3367d6;
  box-shadow: 0 2px 8px rgba(66, 133, 244, 0.3);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.send-btn svg {
  width: 18px;
  height: 18px;
}

/* Recording Status */
.recording-status {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.75rem;
  padding: 0.75rem;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 0.75rem;
  color: #dc2626;
  font-size: 0.875rem;
}

.recording-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ef4444;
  animation: pulse 1s ease-in-out infinite;
}

.cancel-btn {
  margin-left: auto;
  padding: 0.25rem 0.75rem;
  border: 1px solid #dc2626;
  background: transparent;
  color: #dc2626;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.cancel-btn:hover {
  background: #dc2626;
  color: white;
}

/* Speaking Overlay */
.speaking-overlay {
  position: fixed;
  bottom: 120px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 50;
  pointer-events: none;
}

.speaking-waves {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
}

.speaking-wave {
  width: 4px;
  height: 40px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 2px;
  animation: speaking-wave 1.5s ease-in-out infinite;
}

@keyframes speaking-wave {
  0%, 100% {
    transform: scaleY(0.3);
    opacity: 0.5;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}

.animate-fadeInRight {
  animation: fadeInRight 0.3s ease-out;
}

.animate-fadeInLeft {
  animation: fadeInLeft 0.3s ease-out;
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .message {
    max-width: 90%;
  }
  
  .chat-header {
    padding: 0.75rem 1rem;
  }
  
  .messages-container {
    padding: 1.5rem 1rem;
  }
  
  .input-container {
    padding: 0.75rem 1rem;
  }
}
</style>
