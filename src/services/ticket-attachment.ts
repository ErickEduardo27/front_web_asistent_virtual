import api from './api'
import type { TicketAttachment, PaginatedResponse, PaginationParams } from '@/types/tickets'

export interface CreateTicketAttachmentRequest {
    ticket: string
    file: File
    description?: string
}

export class TicketAttachmentService {
    private endpoint = '/ticket-attachments/'

    // Listar adjuntos de un ticket
    async getByTicket(ticketId: string, params?: PaginationParams): Promise<PaginatedResponse<TicketAttachment>> {
        return api.get(`${this.endpoint}/by-ticket/${ticketId}/`, params)
    }

    // Obtener un adjunto por ID
    async getById(id: string): Promise<TicketAttachment> {
        return api.get(`${this.endpoint}/${id}/`)
    }

    // Subir nuevo adjunto
    async upload(data: CreateTicketAttachmentRequest): Promise<TicketAttachment> {
        const formData = new FormData()
        formData.append('ticket', data.ticket)
        formData.append('file', data.file)
        if (data.description) {
            formData.append('description', data.description)
        }

        return api.upload(this.endpoint, formData)
    }

    // Eliminar adjunto
    async delete(id: string): Promise<void> {
        return api.delete(`${this.endpoint}/${id}/`)
    }

    // Descargar adjunto
    async download(id: string): Promise<Blob> {
        const response = await api.getAxiosInstance().get(`${this.endpoint}/${id}/download/`, {
            responseType: 'blob'
        })
        return response.data
    }

    // Obtener URL de descarga
    getDownloadUrl(id: string): string {
        return `${api.getBaseURL()}${this.endpoint}/${id}/download/`
    }
}

export default new TicketAttachmentService()
