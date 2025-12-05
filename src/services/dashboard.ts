import api from './api'
import type { Agent } from '@/types/tickets'

interface TicketsTotals {
  total_mes: number
  total_mes_anterior: number
  variacion_percent: number | null
}

export class DashboardService {
  private endpoint = '/dashboard'

  // Obtener totales de tickets por mes
  async getTicketsTotalsMes(): Promise<TicketsTotals> {
    return api.get(`${this.endpoint}/tickets-totals-mes/`)
  }
  getTiempoResolucion(): Promise<any> {
    return api.get(`${this.endpoint}/tiempo-resolucion/`)
  }
  getTicketsMensualesAbiertoCerrado(): Promise<any> {
    return api.get(`${this.endpoint}/tickets-mensuales-abiertos-cerrados/`)
  }
  getTicketsSemanaActual(): Promise<any> {
    return api.get(`${this.endpoint}/tickets-semana-actual/`)
  }
  getTicketsPorEstado(): Promise<any> {
    return api.get(`${this.endpoint}/tickets-por-estado/`)
  }
  getSubconsultasCantidad(): Promise<any> {
    return api.get(`${this.endpoint}/subconsultas-cantidad/`)
  }
  getRendimientoAgentes(): Promise<any> {
    return api.get(`${this.endpoint}/rendimiento-agentes/`)
  }
  // Obtener un agente por ID
  async getById(id: string): Promise<Agent> {
    return api.get(`${this.endpoint}/${id}/`)
  }
  // Crear nuevo agente
  async create(userId: number): Promise<Agent> {
    return api.post(`${this.endpoint}/`, { user: userId })
  }

  // Actualizar agente
  async update(id: string, data: { active?: boolean }): Promise<Agent> {
    return api.put(`${this.endpoint}/${id}/`, data)
  }

  // Eliminar agente
  async delete(id: string): Promise<void> {
    return api.delete(`${this.endpoint}/${id}/`)
  }

  // Obtener agentes activos
  async getActive(): Promise<Agent[]> {
    return api.get(`${this.endpoint}/activos/`)
  }

  // Obtener agentes de un equipo
  async getByTeam(teamId: string): Promise<Agent[]> {
    return api.get(`${this.endpoint}/by-team/${teamId}/`)
  }
}

export default new DashboardService()
