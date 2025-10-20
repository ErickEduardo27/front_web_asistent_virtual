import api from './api'
import type { ChatSession, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateChatSessionRequest {
    platform: number
    external_session_id?: string
    phone_e164?: string
    user?: number
    extra?: Record<string, any>
}

export class ChatSessionService {
    private endpoint = '/chat-sessions'

    // Listar sesiones de chat
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<ChatSession>> {
        return api.get(this.endpoint, params)
    }

    // Obtener sesión por ID
    async getById(id: string): Promise<ChatSession> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva sesión
    async create(data: CreateChatSessionRequest): Promise<ChatSession> {
        return api.post(this.endpoint, data)
    }

    // Actualizar sesión
    async update(id: string, data: Partial<CreateChatSessionRequest>): Promise<ChatSession> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar sesión
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener sesión activa por teléfono
    async getActiveByPhone(phone: string, platformId: number): Promise<ChatSession | null> {
        return api.get(`${this.endpoint}/active-by-phone/`, {
            phone,
            platform: platformId
        })
    }

    // Obtener sesión por ID externo
    async getByExternalId(externalId: string, platformId: number): Promise<ChatSession | null> {
        return api.get(`${this.endpoint}/by-external-id/`, {
            external_id: externalId,
            platform: platformId
        })
    }

    // Activar/desactivar sesión
    async toggleActive(id: string): Promise<ChatSession> {
        return api.patch(`${this.endpoint}/${id}/toggle-active/`)
    }

    // Obtener sesiones de un usuario
    async getByUser(userId: number): Promise<ChatSession[]> {
        return api.get(`${this.endpoint}/by-user/${userId}/`)
    }

    // Obtener sesiones activas
    async getActive(): Promise<ChatSession[]> {
        return api.get(`${this.endpoint}/activos/`)
    }
}

export default new ChatSessionService()
