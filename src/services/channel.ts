import api from './api'
import type { Channel, CreateChannelRequest, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class ChannelService {
    private endpoint = '/canales'

    // Listar todos los canales
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Channel>> {
        return api.get(this.endpoint, params)
    }

    // Obtener un canal por ID
    async getById(id: number): Promise<Channel> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo canal
    async create(data: CreateChannelRequest): Promise<Channel> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar canal
    async update(id: number, data: Partial<CreateChannelRequest>): Promise<Channel> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar canal
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener canales activos (para dropdowns)
    async getActive(): Promise<Channel[]> {
        return api.get(`${this.endpoint}/activos/`)
    }
}

export default new ChannelService()
