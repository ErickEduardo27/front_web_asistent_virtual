import api from './api'
import type { TicketComment, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateTicketCommentRequest {
    ticket: string
    body: string
    is_internal: boolean
}

export class TicketCommentService {
    private endpoint = '/ticket-comments/'

    // Listar comentarios de un ticket
    async getByTicket(ticketId: string, params?: PaginationParams): Promise<PaginatedResponse<TicketComment>> {
        return api.get(`${this.endpoint}/by-ticket/${ticketId}/`, params)
    }

    // Obtener un comentario por ID
    async getById(id: string): Promise<TicketComment> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo comentario
    async create(data: CreateTicketCommentRequest): Promise<TicketComment> {
        return api.post(this.endpoint, data)
    }

    // Actualizar comentario
    async update(id: string, data: { body: string }): Promise<TicketComment> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar comentario
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener comentarios públicos de un ticket
    async getPublic(ticketId: string): Promise<TicketComment[]> {
        return api.get(`${this.endpoint}/public/${ticketId}/`)
    }

    // Obtener comentarios internos de un ticket
    async getInternal(ticketId: string): Promise<TicketComment[]> {
        return api.get(`${this.endpoint}/internal/${ticketId}/`)
    }
}

export default new TicketCommentService()
