import api from './api'
import type { Agent, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class AgentService {
    private endpoint = '/agentes'

    // Listar todos los agentes
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Agent>> {
        return api.get(this.endpoint, params)
    }

    // Obtener un agente por ID
    async getById(id: string): Promise<Agent> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo agente
    async create(userId: number): Promise<Agent> {
        return api.post(`${this.endpoint}/`, { user_id: userId })
    }

    // Actualizar agente
    async update(id: string, data: { active?: boolean }): Promise<Agent> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar agente
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener agentes activos
    async getActive(): Promise<Agent[]> {
        return api.get(`${this.endpoint}/activos/`)
    }

    // Obtener agentes de un equipo
    async getByTeam(teamId: string): Promise<Agent[]> {
        return api.get(`${this.endpoint}/by-team/${teamId}/`)
    }
}

export default new AgentService()
