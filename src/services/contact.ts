import api from './api'
import type { PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface Contact {
  id: string
  nombre: string
  apellidos: string
  nombre_completo?: string
  numero_celular: string
  email?: string
  notas?: string
  estado_activo: boolean
  total_mensajes?: number
  ultimo_mensaje_fecha?: string
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  contact: string
  direccion: 'in' | 'out'
  mensaje: string
  payload?: Record<string, unknown>
  provider_message_id?: string
  intent?: string
  entities?: Record<string, unknown>
  related_ticket?: string
  sender?: string
  created_at: string
  updated_at: string
}

export interface CreateContactRequest {
  nombre: string
  apellidos: string
  numero_celular: string
  email?: string
  notas?: string
}

export interface CreateContactMessageRequest {
  contact_id: string
  mensaje: string
  payload?: Record<string, unknown>
}

export interface SendBulkMessageRequest {
  contact_ids: string[]
  mensaje: string
  payload?: Record<string, unknown>
}

export interface BulkMessageResponse {
  success: number
  failed: number
  total: number
  errors?: Record<string, string>
}

export interface ImportContactsRequest {
  nombre: string
  apellidos: string
  numero_celular: string
  email?: string
  notas?: string
}

export interface ImportContactsResponse {
  created: number
  updated: number
  errors: number
  details?: Record<string, string>
}

export class ContactService {
  private endpoint = '/contactos'
  private messageEndpoint = '/mensajes-contacto'

  // ==================== CONTACTOS ====================

  // Listar contactos
  async getAll(params?: PaginationParams): Promise<PaginatedResponse<Contact>> {
    return api.get(this.endpoint, params)
  }

  // Obtener contacto por ID
  async getById(id: string): Promise<Contact> {
    return api.get(`${this.endpoint}/${id}/`)
  }

  // Crear nuevo contacto
  async create(data: CreateContactRequest): Promise<Contact> {
    return api.post(`${this.endpoint}/`, data)
  }

  // Actualizar contacto
  async update(id: string, data: Partial<CreateContactRequest>): Promise<Contact> {
    return api.put(`${this.endpoint}/${id}/`, data)
  }

  // Eliminar contacto
  async delete(id: string): Promise<void> {
    return api.delete(`${this.endpoint}/${id}/`)
  }

  // Buscar contactos
  async search(query: string): Promise<Contact[]> {
    return api.get(`${this.endpoint}/buscar/`, { q: query })
  }

  // Obtener contacto por número de celular
  async getByPhone(numero: string): Promise<Contact> {
    return api.get(`${this.endpoint}/por_celular/`, { numero })
  }

  // Obtener historial de mensajes de un contacto
  async getMessageHistory(contactId: string, direccion?: 'in' | 'out'): Promise<ContactMessage[]> {
    const params: Record<string, string> = {}
    if (direccion) {
      params.direccion = direccion
    }
    return api.get(`${this.endpoint}/${contactId}/historial_mensajes/`, params)
  }

  // ==================== MENSAJES DE CONTACTO ====================

  // Listar mensajes
  async getMessages(params?: PaginationParams): Promise<PaginatedResponse<ContactMessage>> {
    return api.get(this.messageEndpoint, params)
  }

  // Crear mensaje (recibido)
  async createMessage(data: {
    contact: string
    direccion: 'in' | 'out'
    mensaje: string
    sender?: string
    payload?: Record<string, unknown>
  }): Promise<ContactMessage> {
    return api.post(`${this.messageEndpoint}/`, data)
  }

  // Enviar mensaje (out)
  async sendMessage(data: CreateContactMessageRequest): Promise<ContactMessage> {
    return api.post(`${this.messageEndpoint}/enviar_mensaje/`, data)
  }

  // Obtener mensajes de un contacto
  async getContactMessages(contactId: string, direccion?: 'in' | 'out'): Promise<ContactMessage[]> {
    const params: Record<string, string> = { contact_id: contactId }
    if (direccion) {
      params.direccion = direccion
    }
    return api.get(`${this.messageEndpoint}/por_contacto/`, params)
  }

  // Obtener últimos mensajes
  async getLatestMessages(): Promise<ContactMessage[]> {
    return api.get(`${this.messageEndpoint}/ultimos_mensajes/`)
  }

  // Enviar mensaje a múltiples contactos
  async sendBulkMessage(data: SendBulkMessageRequest): Promise<BulkMessageResponse> {
    return api.post(`${this.messageEndpoint}/enviar_mensaje_masivo/`, data)
  }

  // Importar contactos masivamente
  async importContactsBulk(contacts: ImportContactsRequest[]): Promise<ImportContactsResponse> {
    return api.post(`${this.endpoint}/importar_masivo/`, { contacts })
  }
}

export default new ContactService()




