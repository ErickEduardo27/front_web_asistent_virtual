import api from './api'
import type { Team, CreateTeamRequest, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class TeamService {
    private endpoint = '/equipos'

    // Listar todos los equipos
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Team>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener un equipo por ID
    async getById(id: string): Promise<Team> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo equipo
    async create(data: CreateTeamRequest): Promise<Team> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar equipo
    async update(id: string, data: Partial<CreateTeamRequest>): Promise<Team> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar equipo
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener equipos con sus agentes
    async getWithAgents(id: string): Promise<Team> {
        return api.get(`${this.endpoint}/${id}/agents/`)
    }

    // Asignar agentes a un equipo
    async assignAgents(id: string, agentIds: string[]): Promise<Team> {
        return api.post(`${this.endpoint}/${id}/assign-agents/`, { agent_ids: agentIds })
    }
}

export default new TeamService()
