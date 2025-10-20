import api from './api'
import type { Priority, CreatePriorityRequest, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class PriorityService {
    private endpoint = '/prioridades'

    // Listar todas las prioridades
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Priority>> {
        return api.get(this.endpoint, params)
    }

    // Obtener una prioridad por ID
    async getById(id: number): Promise<Priority> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva prioridad
    async create(data: CreatePriorityRequest): Promise<Priority> {
        return api.post(this.endpoint, data)
    }

    // Actualizar prioridad
    async update(id: number, data: Partial<CreatePriorityRequest>): Promise<Priority> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar prioridad
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener prioridades activas (para dropdowns)
    async getActive(): Promise<Priority[]> {
        return api.get(`${this.endpoint}/activos/`)
    }
}

export default new PriorityService()
