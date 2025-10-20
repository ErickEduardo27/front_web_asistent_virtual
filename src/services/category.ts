import api from './api'
import type { Category, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateCategoryRequest {
    name: string
    parent?: string
    description: string
}

export class CategoryService {
    private endpoint = '/categorias'

    // Listar todas las categorías
    async getAll(params?: PaginationParams): Promise<PaginatedResponse<Category>> {
        return api.get(`${this.endpoint}/`, params)
    }

    // Obtener una categoría por ID
    async getById(id: string): Promise<Category> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Crear nueva categoría
    async create(data: CreateCategoryRequest): Promise<Category> {
        return api.post(`${this.endpoint}/`, data)
    }

    // Actualizar categoría
    async update(id: string, data: Partial<CreateCategoryRequest>): Promise<Category> {
        return api.put(`${this.endpoint}/${id}/`, data)
    }

    // Eliminar categoría
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Obtener categorías principales (sin padre)
    async getRoot(): Promise<Category[]> {
        return api.get(`${this.endpoint}/padres/`)
    }

    // Obtener subcategorías de una categoría
    async getChildren(parentId: string): Promise<Category[]> {
        return api.get(`${this.endpoint}/${parentId}/children/`)
    }

    // Obtener árbol completo de categorías
    async getTree(): Promise<Category[]> {
        return api.get(`${this.endpoint}/tree/`)
    }
}

export default new CategoryService()
