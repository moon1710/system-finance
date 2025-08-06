// /src/lib/email/utils.ts
import sgMail from '@/lib/sendgrid'
import { EMAIL_CONFIG } from './config'
import type { BaseEmailData, EstadoRetiro } from './types'

/**
 * Formatea un monto como moneda USD
 */
export function formatearMonto(monto: number): string {
  return monto.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

/**
 * Genera el asunto para emails de actualización de estado
 */
export function getSubjectActualizacionEstado(estado: EstadoRetiro): string {
  switch (estado) {
    case 'Aprobado':
      return `Backstage Pagos::: Tu retiro ha sido aprobado`
    case 'Completado':
      return `Backstage Pagos::: ¡Tu transferencia ha sido completada!`
    case 'Rechazado':
      return `Backstage Pagos::: Tu solicitud de retiro fue rechazada`
    default:
      return `Backstage Pagos::: Actualización de tu retiro`
  }
}

/**
 * Construye un enlace de recuperación de contraseña
 */
export function buildRecoveryLink(token: string): string {
  return `${EMAIL_CONFIG.baseUrl}/reset-password?token=${token}`
}

/**
 * Función base para enviar emails
 * Ahora acepta tanto string como array de strings para 'to'
 */
export async function sendEmail(emailData: BaseEmailData): Promise<void> {
  try {
    // SendGrid acepta tanto string como array para 'to'
    await sgMail.send(emailData)
    
    // Manejar el log para ambos casos
    const recipients = Array.isArray(emailData.to) ? emailData.to.join(', ') : emailData.to
    console.log(`✅ Email enviado exitosamente a: ${recipients}`)
  } catch (error: unknown) {
    const recipients = Array.isArray(emailData.to) ? emailData.to.join(', ') : emailData.to
    
    // Mejorar el manejo de errores
    let errorMessage: string
    if (error && typeof error === 'object' && 'response' in error) {
      const sgError = error as { response?: { body?: unknown }; message?: string }
      const bodyMessage = sgError.response?.body ? String(sgError.response.body) : null
      errorMessage = bodyMessage || sgError.message || 'Error desconocido'
    } else if (error instanceof Error) {
      errorMessage = error.message
    } else {
      errorMessage = String(error)
    }
    
    console.error(`❌ Error al enviar email a ${recipients}:`, errorMessage)
    throw new Error(`Fallo al enviar email: ${errorMessage}`)
  }
}

/**
 * Valida que un email tenga el formato correcto
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Valida que los emails en un array sean válidos
 */
export function validateEmails(emails: string[]): boolean {
  return emails.every(email => validateEmail(email))
}

/**
 * Logger para operaciones de email
 */
export const emailLogger = {
  success: (operation: string, email: string, details?: unknown) => {
    console.log(`✅ [EMAIL SUCCESS] ${operation} - ${email}`, details ? JSON.stringify(details) : '')
  },
  
  error: (operation: string, email: string, error: unknown) => {
    console.error(`❌ [EMAIL ERROR] ${operation} - ${email}:`, error)
  },
  
  warn: (operation: string, message: string) => {
    console.warn(`⚠️ [EMAIL WARN] ${operation}: ${message}`)
  },
  
  info: (operation: string, message: string) => {
    console.info(`ℹ️ [EMAIL INFO] ${operation}: ${message}`)
  }
}

export function parseMonto(monto: string | number): number {
  if (typeof monto === 'number') {
    return monto
  }
  
  // Si es string, limpiar y convertir
  const cleanMonto = monto
    .toString()
    .replace(/[^\d.-]/g, '') // Remover todo excepto dígitos, puntos y guiones
    .replace(/,/g, '') // Remover comas
  
  const parsed = parseFloat(cleanMonto)
  
  if (isNaN(parsed)) {
    throw new Error(`Monto inválido: ${monto}`)
  }
  
  return parsed
}