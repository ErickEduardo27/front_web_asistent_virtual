import api from './api'
import type { ChatMessage, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateChatMessageRequest {
    session: string
    direction: 'in' | 'out'
    message: string
    payload?: Record<string, any>
    provider_message_id?: string
    intent?: string
    entities?: Record<string, any>
    related_ticket?: string
    sender?: string
}

export class ChatMessageService {
    private endpoint = '/mensajes-chat'

    // Listar mensajes de una sesión
    async getBySession(sessionId: string, params?: PaginationParams): Promise<PaginatedResponse<ChatMessage>> {
        return api.get(`${this.endpoint}/by-session/${sessionId}/`, params)
    }

    // Obtener mensaje por ID
    async getById(id: string): Promise<ChatMessage> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo mensaje
    async create(data: CreateChatMessageRequest): Promise<ChatMessage> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar mensaje
    async update(id: string, data: Partial<CreateChatMessageRequest>): Promise<ChatMessage> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar mensaje
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener mensajes por ID del proveedor
    async getByProviderId(providerMessageId: string): Promise<ChatMessage | null> {
        return api.get(`${this.endpoint}/by-provider-id/`, {
            provider_message_id: providerMessageId
        })
    }

    // Obtener mensajes por intent
    async getByIntent(intent: string, params?: PaginationParams): Promise<PaginatedResponse<ChatMessage>> {
        return api.get(`${this.endpoint}/by-intent/`, { intent, ...params })
    }

    // Obtener mensajes relacionados con un ticket
    async getByTicket(ticketId: string): Promise<ChatMessage[]> {
        return api.get(`${this.endpoint}/by-ticket/${ticketId}/`)
    }

    // Obtener historial completo de una sesión
    async getSessionHistory(sessionId: string): Promise<ChatMessage[]> {
        return api.get(`${this.endpoint}/history/${sessionId}/`)
    }

    // Buscar mensajes por texto
    async search(query: string, params?: PaginationParams): Promise<PaginatedResponse<ChatMessage>> {
        return api.get(`${this.endpoint}/search/`, { q: query, ...params })
    }
}

export default new ChatMessageService()
