// Configuración de la API
export const API_CONFIG = {
    // URL base de la API
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.redbaron.click/api',

    // Timeout para las peticiones
    TIMEOUT: 10000,

    // Endpoints principales
    ENDPOINTS: {
        // Autenticación
        AUTH: {
            LOGIN: '/auth/login/',
            LOGOUT: '/auth/logout/',
            REFRESH: '/auth/refresh/',
            PROFILE: '/auth/profile/',
        },

        // Usuarios
        USUARIOS: '/usuarios/',

        // Tickets
        TICKETS: '/tickets/',
        PRIORITIES: '/priorities/',
        TICKET_STATUSES: '/ticket-statuses/',
        CHANNELS: '/channels/',
        TEAMS: '/teams/',
        AGENTS: '/agents/',
        CATEGORIES: '/categories/',
        SLA_POLICIES: '/sla-policies/',

        // Comentarios y eventos
        TICKET_COMMENTS: '/ticket-comments/',
        TICKET_EVENTS: '/ticket-events/',
        TICKET_ATTACHMENTS: '/ticket-attachments/',

        // Chat
        CHAT_PLATFORMS: '/chat-platforms/',
        CHAT_SESSIONS: '/chat-sessions/',
        CHAT_MESSAGES: '/chat-messages/',

        // Encuestas
        SATISFACTION_SURVEYS: '/satisfaction-surveys/',
    },

    // Configuración de paginación por defecto
    PAGINATION: {
        DEFAULT_PAGE_SIZE: 10,
        PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
    },

    // Configuración de archivos
    UPLOAD: {
        MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
        ALLOWED_TYPES: [
            'image/jpeg',
            'image/png',
            'image/gif',
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/plain',
            'text/csv',
        ],
    },
}

// Headers por defecto
export const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
}

// Configuración de autenticación
export const AUTH_CONFIG = {
    TOKEN_KEY: 'auth_token',
    REFRESH_TOKEN_KEY: 'refresh_token',
    USER_KEY: 'user_data',
}
