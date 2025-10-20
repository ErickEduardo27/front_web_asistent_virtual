import api from './api'
import type { SLAPolicy, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateSLAPolicyRequest {
    team: string
    category: string
    priority: number
    response_time: string // DurationField format
    resolve_time: string // DurationField format
    active: boolean
}

export class SLAPolicyService {
    private endpoint = '/sla-policies'

    // Listar todas las políticas SLA
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<SLAPolicy>> {
        return api.get(this.endpoint, params)
    }

    // Obtener una política SLA por ID
    async getById(id: string): Promise<SLAPolicy> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva política SLA
    async create(data: CreateSLAPolicyRequest): Promise<SLAPolicy> {
        return api.post(this.endpoint, data)
    }

    // Actualizar política SLA
    async update(id: string, data: Partial<CreateSLAPolicyRequest>): Promise<SLAPolicy> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar política SLA
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener políticas activas
    async getActive(): Promise<SLAPolicy[]> {
        return api.get(`${this.endpoint}/activos/`)
    }

    // Obtener política por team, categoría y prioridad
    async getByTeamCategoryPriority(teamId: string, categoryId: string, priorityId: number): Promise<SLAPolicy | null> {
        return api.get(`${this.endpoint}/lookup/`, {
            team: teamId,
            category: categoryId,
            priority: priorityId
        })
    }

    // Obtener políticas de un equipo
    async getByTeam(teamId: string): Promise<SLAPolicy[]> {
        return api.get(`${this.endpoint}/by-team/${teamId}/`)
    }
}

export default new SLAPolicyService()
