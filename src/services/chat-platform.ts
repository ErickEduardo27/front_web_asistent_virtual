import api from './api'
import type { ChatPlatform, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateChatPlatformRequest {
    code: string
    name: string
    description: string
    is_active: boolean
}

export class ChatPlatformService {
    private endpoint = '/chat-platforms'

    // Listar todas las plataformas de chat
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<ChatPlatform>> {
        return api.get(this.endpoint, params)
    }

    // Obtener una plataforma por ID
    async getById(id: number): Promise<ChatPlatform> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva plataforma
    async create(data: CreateChatPlatformRequest): Promise<ChatPlatform> {
        return api.post(this.endpoint, data)
    }

    // Actualizar plataforma
    async update(id: number, data: Partial<CreateChatPlatformRequest>): Promise<ChatPlatform> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar plataforma
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener plataformas activas
    async getActive(): Promise<ChatPlatform[]> {
        return api.get(`${this.endpoint}/activos/`)
    }
}

export default new ChatPlatformService()
