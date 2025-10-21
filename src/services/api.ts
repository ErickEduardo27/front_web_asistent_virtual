import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';

// Configuración base de la API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.redbaron.click/api'

class ApiService {
    private api: AxiosInstance

    constructor() {
        this.api = axios.create({
            baseURL: API_BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        })

        // Interceptor para agregar token de autenticación
        this.api.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('auth_token')
                if (token) {
                    config.headers.Authorization = `Token ${token}`
                }
                return config
            },
            (error) => {
                return Promise.reject(error)
            }
        )

        // Interceptor para manejar respuestas y errores
        this.api.interceptors.response.use(
            (response: AxiosResponse) => {
                return response
            },
            (error) => {
                if (error.response?.status === 401) {
                    // Token expirado o inválido
                    /* localStorage.removeItem('auth_token')
                    window.location.href = '/login' */
                }
                return Promise.reject(error)
            }
        )
    }

    // Métodos HTTP genéricos
    async get<T>(url: string, params?: any): Promise<T> {
        const response = await this.api.get(url, { params })
        return response.data
    }

    async post<T>(url: string, data?: any): Promise<T> {
        const response = await this.api.post(url, data)
        return response.data
    }

    async put<T>(url: string, data?: any): Promise<T> {
        const response = await this.api.put(url, data)
        return response.data
    }

    async patch<T>(url: string, data?: any): Promise<T> {
        const response = await this.api.patch(url, data)
        return response.data
    }

    async delete<T>(url: string): Promise<T> {
        const response = await this.api.delete(url)
        return response.data
    }

    // Método para subir archivos
    async upload<T>(url: string, formData: FormData): Promise<T> {
        const response = await this.api.post(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
        return response.data
    }

    // Método para obtener la instancia de axios (para casos especiales)
    getAxiosInstance(): AxiosInstance {
        return this.api
    }

    // Método para obtener la URL base
    getBaseURL(): string {
        return this.api.defaults.baseURL || ''
    }
}

export default new ApiService()
