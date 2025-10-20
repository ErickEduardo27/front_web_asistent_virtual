// Tipos basados en los modelos del backend

export interface Priority {
    id: number
    code: string
    name: string
    order: number
    color: string
    is_active: boolean
}

export interface TicketStatus {
    id: number
    code: string
    name: string
    description: string
    is_final: boolean
    color: string
    is_active: boolean
    order: string
}

export interface HistorialTicketStatus {
    id: number
    ticket: Ticket
    estado: TicketStatus
    descripcion: string
    justificacion: string
    cambiado_por_id: string
    fecha_cambio: string
}

export interface Channel {
    id: number
    code: string
    name: string
    description: string
    is_active: boolean
}

export interface Team {
    id: string
    name: string
    description: string
    business_hours_start?: string
    business_hours_end?: string
    works_mon: boolean
    works_tue: boolean
    works_wed: boolean
    works_thu: boolean
    works_fri: boolean
    works_sat: boolean
    works_sun: boolean
    created_at: string
    updated_at: string
}

export interface Agent {
    id: string
    /* user: {
        id: number
        nombre: string
        email: string
        username: string
    } */
    /* teams: Team[] */
    active: boolean
    user_email: string
    user_name: string
}

export interface Category {
    id: string
    name: string
    parent?: Category
    description: string
    created_at: string
    updated_at: string
}

export interface SLAPolicy {
    id: string
    team: Team
    category: Category
    priority: Priority
    response_time: string // DurationField
    resolve_time: string // DurationField
    active: boolean
    created_at: string
    updated_at: string
}

export interface User {
    id: number
    nombre: string
    email: string
    username: string
    estado: boolean
    creado_en: string
}

export interface TipoCliente {
    id: number
    nombre: string
    descripcion?: string
    estado: boolean
    creado_en: string
}

export interface Cliente {
    id: number
    nombre: string
    tipo_cliente?: TipoCliente
    dni?: string
    direccion?: string
    telefono?: string
    email?: string
    creado_en: string,
    usuario?: number
}

export interface Consulta {
    id: number
    nombre: string
    tipo_cliente?: TipoCliente
    descripcion?: string
    estado: boolean
    creado_en: string
}

export interface SubConsulta {
    id: number
    consulta: Consulta | number
    nombre: string
    descripcion?: string
    estado: boolean
    creado_en: string
}

export interface Ticket {
    id: string
    number: string
    title: string
    description: string
    requester?: User
    cliente?: Cliente
    team: Team
    agent_name?: Agent
    category?: Category
    sub_consulta?: SubConsulta
    priority?: Priority
    status?: TicketStatus
    channel?: Channel
    sla_policy?: SLAPolicy
    first_response_due_at?: string
    resolve_due_at?: string
    first_responded_at?: string
    resolved_at?: string
    closed_at?: string
    is_sla_response_breached: boolean
    is_sla_resolve_breached: boolean
    tags: string[]
    extra: Record<string, any>
    created_at: string
    updated_at: string
    cliente_nombre: string
    status_name?: string
    channel_name?: string
}

export interface EventKind {
    id: number
    code: string
    name: string
    description: string
    icon: string
    color: string
    is_active: boolean
}

export interface TicketEvent {
    id: string
    ticket: Ticket
    actor?: User
    kind: EventKind
    from_value: Record<string, any>
    to_value: Record<string, any>
    note: string
    created_at: string
    updated_at: string
}

export interface TicketComment {
    id: string
    ticket: Ticket
    author?: User
    body: string
    is_internal: boolean
    created_at: string
    updated_at: string
}

export interface TicketAttachment {
    id: string
    ticket: Ticket
    uploader?: User
    file: string // URL del archivo
    mime: string
    size: number
    created_at: string
    updated_at: string
}

export interface SatisfactionSurvey {
    id: string
    ticket: Ticket
    rating: number
    comment: string
    meta: Record<string, any>
    created_at: string
    updated_at: string
}

export interface ChatPlatform {
    id: number
    code: string
    name: string
    description: string
    is_active: boolean
}

export interface ChatSession {
    id: string
    platform: ChatPlatform
    external_session_id: string
    phone_e164: string
    user?: User
    is_active: boolean
    last_activity: string
    extra: Record<string, any>
    created_at: string
    updated_at: string
}

export interface ChatMessage {
    id: string
    session: ChatSession
    direction: 'in' | 'out'
    text: string
    payload: Record<string, any>
    provider_message_id: string
    intent: string
    entities: Record<string, any>
    related_ticket?: Ticket
    created_at: string
    updated_at: string
}

// Tipos para formularios de creación/edición
export interface CreatePriorityRequest {
    code: string
    name: string
    order: number
    color: string
    is_active: boolean
}

export interface CreateTicketStatusRequest {
    code: string
    name: string
    description: string
    is_final: boolean
    color: string
    is_active: boolean
}

export interface CreateChannelRequest {
    code: string
    name: string
    description: string
    is_active: boolean
}

export interface CreateTeamRequest {
    name: string
    description: string
    business_hours_start?: string
    business_hours_end?: string
    works_mon: boolean
    works_tue: boolean
    works_wed: boolean
    works_thu: boolean
    works_fri: boolean
    works_sat: boolean
    works_sun: boolean
}

export interface CreateTicketRequest {
    title: string
    description: string
    requester?: number
    cliente?: number
    team: string
    agent?: string
    category?: string
    sub_consulta?: number
    priority?: number
    status?: number
    channel?: number
    tags: string[]
    extra: Record<string, any>
}

// Tipos para respuestas paginadas
export interface PaginatedResponse<T> {
    count: number
    next?: string
    previous?: string
    results: T[]
}

// Tipos para filtros
export interface TicketFilters {
    search?: string
    status?: number
    priority?: number
    team?: string
    agent?: string
    category?: string
    channel?: number
    status_name?: string
    channel_name?: string
    requester?: number
    is_sla_breached?: boolean
    tags?: string[]
}

export interface PaginationParams {
    page?: number
    page_size?: number
    ordering?: string
}
