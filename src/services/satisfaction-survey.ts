import api from './api'
import type { SatisfactionSurvey, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateSatisfactionSurveyRequest {
    ticket: string
    rating: number
    comment?: string
    meta?: Record<string, any>
}

export class SatisfactionSurveyService {
    private endpoint = '/satisfaction-surveys'

    // Listar encuestas de satisfacción
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<SatisfactionSurvey>> {
        return api.get(this.endpoint, params)
    }

    // Obtener encuesta por ID
    async getById(id: string): Promise<SatisfactionSurvey> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva encuesta
    async create(data: CreateSatisfactionSurveyRequest): Promise<SatisfactionSurvey> {
        return api.post(this.endpoint, data)
    }

    // Actualizar encuesta
    async update(id: string, data: Partial<CreateSatisfactionSurveyRequest>): Promise<SatisfactionSurvey> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar encuesta
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener encuesta por ticket
    async getByTicket(ticketId: string): Promise<SatisfactionSurvey | null> {
        return api.get(`${this.endpoint}/by-ticket/${ticketId}/`)
    }

    // Obtener estadísticas de satisfacción
    async getStats(filters?: any): Promise<{
        total_surveys: number
        average_rating: number
        rating_distribution: Record<string, number>
        response_rate: number
    }> {
        return api.get(`${this.endpoint}/stats/`, filters)
    }
}

export default new SatisfactionSurveyService()
