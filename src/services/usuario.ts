import type { PaginationParams, PaginatedResponse } from '@/types/tickets'
import apiService from './api'

// Interfaces para Usuario
export interface Usuario {
  id: number
  username: string
  nombre: string
  email: string
  estado: boolean
  fecha_creacion?: string
  fecha_actualizacion?: string
  perfil_nombre: string
  perfil_id: number
  perfiles?: Perfil[]
}
export interface Perfil {
  id: number
  nombre: string
  descripcion: string
  created_at: string
  updated_at: string
}

export interface UsuarioCreate {
  username: string
  nombre: string
  email: string
  password: string
  password_confirm: string
  estado: boolean
}

export interface UsuarioUpdate {
  nombre?: string
  email?: string
  estado?: boolean
}

export interface UsuarioFilters {
  search?: string
  estado?: boolean
}

class UsuarioService {
  private readonly endpoint = '/usuarios'

  /**
   * Obtener lista de usuarios con paginación y filtros
   */
  async getAll(params?: PaginationParams & UsuarioFilters): Promise<PaginatedResponse<Usuario>> {
    return apiService.get<PaginatedResponse<Usuario>>(`${this.endpoint}/`, params)
  }

  /**
   * Obtener usuario por ID
   */
  async getById(id: number): Promise<Usuario> {
    return apiService.get<Usuario>(`${this.endpoint}/${id}/`)
  }

  /**
   * Crear nuevo usuario
   */
  async create(data: UsuarioCreate): Promise<Usuario> {
    return apiService.post<Usuario>(`${this.endpoint}/`, data)
  }

  /**
   * Actualizar usuario existente
   */
  async update(id: number, data: UsuarioUpdate): Promise<Usuario> {
    return apiService.patch<Usuario>(`${this.endpoint}/${id}/`, data)
  }

  /**
   * Eliminar usuario
   */
  async delete(id: number): Promise<void> {
    return apiService.delete<void>(`${this.endpoint}/${id}/`)
  }

  // Obtener usuarios por tipo de perfil
  async getByPerfil(perfil: string | null = null): Promise<Usuario[]> {
    return apiService.get(`${this.endpoint}/buscar_tipo/?nombre_perfil=${perfil}`)
  }
}

export default new UsuarioService()

