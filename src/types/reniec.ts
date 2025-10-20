// Tipos basados en los modelos del backend

export interface ClienteDNI {
    nombres: string
    apellidoPaterno: string
    apellidoMaterno: string
    nombreCompleto: string
    tipoDocumento: string
    numeroDocumento: string
    digitoVerificador: string
}