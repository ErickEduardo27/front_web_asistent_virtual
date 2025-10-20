import apiService from './api'

// Interfaces para Perfil
export interface Perfil {
    id: number
    nombre: string
    descripcion: string
    estado: boolean
}

export interface PerfilUsuario {
    usuario: number
    perfil: number
}

class PerfilService {
    private readonly endpoint = '/perfiles/'
    private readonly perfilUsuarioEndpoint = '/perfil-usuarios/'

    /**
     * Obtener lista de perfiles activos
     */
    async getActive(): Promise<Perfil[]> {
        const response = await apiService.get<any>(this.endpoint)
        // Si la respuesta es paginada
        console.log(response, 'response')
        if (response.results) {
            console.log(response.results.filter((p: Perfil) => p.estado), 'responsessssssssss')
            return response.results.filter((p: Perfil) => p.estado)
        }
        // Si es un array directo
        return Array.isArray(response) ? response.filter((p: Perfil) => p.estado) : []
    }

    /**
     * Obtener todos los perfiles
     */
    async getAll(): Promise<Perfil[]> {
        const response = await apiService.get<any>(this.endpoint)
        return response.results || response
    }

    /**
     * Asignar perfil a usuario
     */
    async assignToUser(data: PerfilUsuario): Promise<any> {
        return apiService.post<any>(this.perfilUsuarioEndpoint, data)
    }

    /**
     * Obtener perfiles de un usuario
     */
    async getByUser(userId: number): Promise<Perfil[]> {
        const response = await apiService.get<any>(`${this.perfilUsuarioEndpoint}?usuario=${userId}`)
        return response.results || response
    }
}

export const perfilService = new PerfilService()
export default perfilService

