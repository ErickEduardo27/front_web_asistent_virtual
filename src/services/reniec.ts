import api from './api'
import type { ClienteDNI } from '@/types/reniec'

export class ReniecService {
    private endpoint = '/consultar-dni'

    // Listar todos los clientes
    async getByDNI(dni: string): Promise<ClienteDNI> {
        return api.get(`${this.endpoint}/?numero=${dni}`)
    }
}

export const reniecService = new ReniecService()


