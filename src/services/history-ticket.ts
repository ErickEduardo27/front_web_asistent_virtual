import api from './api'
import type { HistorialTicketStatus, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class HistoryTicketService {
    private endpoint = '/historial-ticket-status'

    // Listar todos los canales
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<HistorialTicketStatus>> {
        return api.get(this.endpoint, params)
    }

    // Crear nuevo hisotorial de estado de ticket
    async create(data: any): Promise<HistorialTicketStatus> {
        return api.post(`${this.endpoint}/`, data)
    }

    //Listar el historial de un ticket
    async getByTicket(ticket_id: number): Promise<PaginatedResponse<HistorialTicketStatus>> {
        return api.get(`${this.endpoint}/ticket/${ticket_id}`)
    }
}

export default new HistoryTicketService()
