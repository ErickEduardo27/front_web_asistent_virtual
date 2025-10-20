import api from './api'
import type {
    Ticket,
    CreateTicketRequest,
    PaginatedResponse,
    PaginationParams,
    TicketFilters
} from '@/types/tickets'

export class TicketService {
    private endpoint = '/tickets'

    // Listar todos los tickets
    async getAll(params?: PaginationParams & TicketFilters): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener un ticket por ID
    async getById(id: string): Promise<Ticket> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo ticket
    async create(data: CreateTicketRequest): Promise<Ticket> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar ticket
    async update(id: string, data: Partial<CreateTicketRequest>): Promise<Ticket> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar ticket
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Asignar agente a ticket
    async assignAgent(id: string, agentId: string): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/`, { agent_id: agentId })
    }

    // Asignar ticket completo (agente, equipo, estado, prioridad)
    async assign(id: string, data: {
        team?: number
        agent?: string
        status?: string
        priority?: number
        comment?: string
    }): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/`, data)
    }

    // Cambiar estado del ticket
    async changeStatus(id: string, statusId: number): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/change-status/`, { status_id: statusId })
    }

    // Cambiar prioridad del ticket
    async changePriority(id: string, priorityId: number): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/change-priority/`, { priority_id: priorityId })
    }

    // Agregar tags al ticket
    async addTags(id: string, tags: string[]): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/add-tags/`, { tags })
    }

    // Remover tags del ticket
    async removeTags(id: string, tags: string[]): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/remove-tags/`, { tags })
    }

    // Resolver ticket
    async resolve(id: string, note?: string): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/resolve/`, { note })
    }

    // Cerrar ticket
    async close(id: string, note?: string): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/close/`, { note })
    }

    // Cancelar ticket
    async cancel(id: string, note?: string): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/cancel/`, { note })
    }

    // Reabrir ticket
    async reopen(id: string, note?: string): Promise<Ticket> {
        return api.patch(`${this.endpoint}/${id}/reopen/`, { note })
    }

    // Obtener tickets por agente
    async getByAgent(agentId: string, params?: PaginationParams): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/by-agent/${agentId}/`, params)
    }

    // Obtener tickets por equipo
    async getByTeam(teamId: string, params?: PaginationParams): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/by-team/${teamId}/`, params)
    }

    // Obtener tickets por solicitante
    async getByRequester(requesterId: number, params?: PaginationParams): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/by-requester/${requesterId}/`, params)
    }

    // Obtener tickets con SLA vencido
    async getOverdueSLA(params?: PaginationParams): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/overdue-sla/`, params)
    }

    // Obtener estadísticas de tickets
    async getStats(filters?: TicketFilters): Promise<{
        total: number
        open: number
        pending: number
        resolved: number
        closed: number
        overdue_sla: number
    }> {
        return api.get(`${this.endpoint}/stats/`, filters)
    }

    // Buscar tickets
    async search(query: string, params?: PaginationParams): Promise<PaginatedResponse<Ticket>> {
        return api.get(`${this.endpoint}/search/`, { ...params, q: query })
    }

    // Obtener tickets relacionados
    async getRelated(id: string): Promise<Ticket[]> {
        return api.get(`${this.endpoint}/${id}/related/`)
    }

    // Duplicar ticket
    async duplicate(id: string): Promise<Ticket> {
        return api.post(`${this.endpoint}/${id}/duplicate/`)
    }

    // Exportar tickets (CSV/Excel)
    /* async export(filters?: TicketFilters, format: 'csv' | 'excel' = 'csv'): Promise<Blob> {
        const response = await api.get(`${this.endpoint}/export/`, {
            params: { ...filters, format },
            responseType: 'blob'
        })
        return response.data as Blob
    } */
}

export default new TicketService()
