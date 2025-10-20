import api from './api'
import type { SubConsulta, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class SubConsultaService {
    private endpoint = '/subconsultas'

    // Listar todas las subconsultas
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<SubConsulta>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener una subconsulta por ID
    async getById(id: number): Promise<SubConsulta> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva subconsulta
    async create(data: Partial<SubConsulta>): Promise<SubConsulta> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar subconsulta
    async update(id: number, data: Partial<SubConsulta>): Promise<SubConsulta> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar subconsulta
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener subconsultas activas (para dropdowns)
    async getActive(): Promise<SubConsulta[]> {
        return api.get(`${this.endpoint}/activas/`)
    }

    // Obtener subconsultas por consulta
    async getByConsulta(consultaId: number): Promise<SubConsulta[]> {
        return api.get(`${this.endpoint}/por_consulta/`, { consulta_id: consultaId })
    }
}

export const subConsultaService = new SubConsultaService()


