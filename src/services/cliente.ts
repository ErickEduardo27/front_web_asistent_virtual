import api from './api'
import type { Cliente, PaginatedResponse, PaginationParams } from '@/types/tickets'

export class ClienteService {
    private endpoint = '/clientes'

    // Listar todos los clientes
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Cliente>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Buscar un cliente por DNI
    async getByDNI(dni: string): Promise<{ existe: boolean; cliente?: Cliente }> {
        return api.get(`${this.endpoint}/buscar_por_dni/?dni=${dni}`)
    }

    // Obtener un cliente por ID
    async getById(id: number): Promise<Cliente> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nuevo cliente
    async create(data: Partial<Cliente>): Promise<Cliente> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar cliente
    async update(id: number, data: Partial<Cliente>): Promise<Cliente> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar cliente
    async delete(id: number): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Buscar clientes
    async search(query: string): Promise<Cliente[]> {
        return api.get(`${this.endpoint}/buscar/`, { q: query })
    }

    // Obtener clientes por tipo
    async getByTipo(tipoClienteId: number): Promise<Cliente[]> {
        return api.get(`${this.endpoint}/por_tipo/`, { tipo_cliente_id: tipoClienteId })
    }
}

export const clienteService = new ClienteService()


