import api from './api'
import type { TicketEvent, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateTicketEventRequest {
    ticket: string
    kind: number
    from_value?: Record<string, any>
    to_value?: Record<string, any>
    note?: string
}

export class TicketEventService {
    private endpoint = '/ticket-events/'

    // Listar eventos de un ticket
    async getByTicket(ticketId: string, params?: PaginationParams): Promise<PaginatedResponse<TicketEvent>> {
        return api.get(`${this.endpoint}/by-ticket/${ticketId}/`, params)
    }

    // Obtener un evento por ID
    async getById(id: string): Promise<TicketEvent> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo evento
    async create(data: CreateTicketEventRequest): Promise<TicketEvent> {
        return api.post(this.endpoint, data)
    }

    // Obtener tipos de eventos
    async getEventKinds(): Promise<any[]> {
        return api.get('/event-kinds/')
    }

    // Obtener historial completo de un ticket
    async getTicketHistory(ticketId: string): Promise<TicketEvent[]> {
        return api.get(`${this.endpoint}/history/${ticketId}/`)
    }
}

export default new TicketEventService()
