import api from './api'
import type { TicketStatus, CreateTicketStatusRequest, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class TicketStatusService {
    private endpoint = '/estados-ticket'

    // Listar todos los estados
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<TicketStatus>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener un estado por ID
    async getById(id: number): Promise<TicketStatus> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo estado
    async create(data: CreateTicketStatusRequest): Promise<TicketStatus> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar estado
    async update(id: number, data: Partial<CreateTicketStatusRequest>): Promise<TicketStatus> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar estado
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener estados activos (para dropdowns)
    async getActive(): Promise<TicketStatus[]> {
        return api.get(`${this.endpoint}/activos/`)
    }

    // Obtener estados finales
    async getFinal(): Promise<TicketStatus[]> {
        return api.get(`${this.endpoint}/final/`)
    }
}

export default new TicketStatusService()
