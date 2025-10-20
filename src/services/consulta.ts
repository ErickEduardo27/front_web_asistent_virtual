import api from './api'
import type { Consulta, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class ConsultaService {
    private endpoint = '/consultas'

    // Listar todas las consultas
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Consulta>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener una consulta por ID
    async getById(id: number): Promise<Consulta> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva consulta
    async create(data: Partial<Consulta>): Promise<Consulta> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar consulta
    async update(id: number, data: Partial<Consulta>): Promise<Consulta> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar consulta
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener consultas activas (para dropdowns)
    async getActive(): Promise<Consulta[]> {
        return api.get(`${this.endpoint}/activas/`)
    }

    // Obtener consultas por tipo de cliente
    async getByTipoCliente(tipoClienteId: number): Promise<Consulta[]> {
        return api.get(`${this.endpoint}/por_tipo_cliente/`, { tipo_cliente_id: tipoClienteId })
    }

    // Obtener subconsultas de una consulta
    async getSubConsultas(id: number): Promise<any[]> {
        return api.get(`${this.endpoint}/${id}/subconsultas/`)
    }
}

export const consultaService = new ConsultaService()


