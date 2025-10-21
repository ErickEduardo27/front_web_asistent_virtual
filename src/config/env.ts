// Environment configuration

export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.redbaron.click/api',
    TIMEOUT: import.meta.env.VITE_API_TIMEOUT || 10000,
    ENDPOINTS: {
        LOGIN: '/auth/login/',
        REGISTER: '/auth/register/',
        LOGOUT: '/auth/logout/',
        PROFILE: '/auth/profile/',
    }
}

// Helper function to build full API URL
export const buildApiUrl = (endpoint: string): string => {
    return `${API_CONFIG.BASE_URL}${endpoint}`
}
