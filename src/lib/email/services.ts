// /src/lib/email/services.ts

import { 
  formatearInfoCuenta, 
  formatearCriterioAlerta, 
  formatearFechaEmail, 
  generarUrlPanelAdmin 
} from './helpers'
import { 
  getBienvenidaTemplate,
  getConfirmacionRetiroTemplate,
  getAlertaAdminTemplate,
  getActualizacionEstadoTemplate,
  getConfirmacionCambioPasswordTemplate,
  getTokenRecuperacionTemplate
} from './templates'
import { 
  sendEmail, 
  formatearMonto, 
  getSubjectActualizacionEstado,
  buildRecoveryLink,
  validateEmail,
  validateEmails,
  emailLogger,
  parseMonto
} from './utils'
import type { 
  BienvenidaEmailData,
  ConfirmacionRetiroData,
  AlertaAdminData,
  ActualizacionEstadoData,
  TokenRecuperacionData
} from './types'

// Configuración de email
const EMAIL_CONFIG = {
  from: {
    email: process.env.EMAIL_FROM || 'moncab.dev@gmail.com',
    name: process.env.EMAIL_FROM_NAME || 'Backstage Música'
  },
  baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
}

/**
 * Servicio para emails de bienvenida
 */
export class BienvenidaEmailService {
  static async enviar({ email, password }: BienvenidaEmailData): Promise<void> {
    if (!validateEmail(email)) {
      throw new Error(`Email inválido: ${email}`)
    }

    const emailData = {
      to: email,
      from: EMAIL_CONFIG.from.email,
      subject: 'Backstage Pagos::: ¡Bienvenido a nuestra plataforma!',
      html: getBienvenidaTemplate(email, password)
    }

    await sendEmail(emailData)
    emailLogger.success('BIENVENIDA', email, { hasPassword: !!password })
  }
}

/**
 * Servicio para emails de confirmación de retiro
 */
export class ConfirmacionRetiroService {
  static async enviar({ email, monto }: ConfirmacionRetiroData): Promise<void> {
    if (!validateEmail(email)) {
      throw new Error(`Email inválido: ${email}`)
    }

    const emailData = {
      to: email,
      from: EMAIL_CONFIG.from.email,
      subject: 'Backstage Pagos::: Confirmación de solicitud de retiro',
      html: getConfirmacionRetiroTemplate(monto)
    }

    await sendEmail(emailData)
    emailLogger.success('CONFIRMACION_RETIRO', email, { monto })
  }
}

/**
 * Servicio para alertas a administradores
 */
export class AlertaAdminService {
  static async enviar({ 
    adminEmails, 
    artistaNombre, 
    monto, 
    solicitudId, 
    cuenta, 
    fecha, 
    cantidadRetiros 
  }: AlertaAdminData): Promise<void> {
    
    if (!validateEmails(adminEmails)) {
      throw new Error(`Uno o más emails de admin son inválidos`)
    }

    if (adminEmails.length === 0) {
      throw new Error('Se requiere al menos un email de administrador')
    }

    // Formatear información usando los helpers
    const infoCuenta = formatearInfoCuenta(cuenta)
    const montoNumerico = parseMonto(monto)
    const criterio = formatearCriterioAlerta(montoNumerico, cantidadRetiros || 0)
    const fechaDate = fecha instanceof Date ? fecha : new Date(fecha)
    const fechaFormateada = formatearFechaEmail(fechaDate)
    const urlPanel = generarUrlPanelAdmin(solicitudId)

    // Preparar datos para el template
    const templateData = {
      solicitudId,
      nombreAdmin: 'Administrador',
      nombreArtista: artistaNombre,
      monto: typeof monto === 'number' ? monto.toLocaleString('en-US') : monto,
      fecha: fechaFormateada,
      cuenta: infoCuenta,  // ← USAR INFORMACIÓN FORMATEADA
      cantidadRetiros: cantidadRetiros || 0,
      criterioAlerta: criterio,  // ← USAR CRITERIO FORMATEADO
      urlPanelAdmin: urlPanel
    }

    // SendGrid supports multiple recipients, but our sendEmail function expects a single string
    // We'll send to each admin individually
    // Enviar un solo correo a todos los administradores usando el campo "to" como array
    const emailData = {
      to: adminEmails,
      from: EMAIL_CONFIG.from.email,
      subject: `Backstage Pagos::: Nueva solicitud de retiro de ${artistaNombre}`,
      html: getAlertaAdminTemplate(templateData)
    }
    await sendEmail(emailData)
    emailLogger.success('ALERTA_ADMIN', adminEmails.join(', '), { 
      artista: artistaNombre, 
      monto,
      solicitudId,
      adminCount: adminEmails.length 
    })
  }
} // ← ADDED MISSING CLOSING BRACE

/**
 * Servicio para actualizaciones de estado de retiro
 */
export class ActualizacionEstadoService {
  static async enviar({ 
    email, 
    estado, 
    nombreCompleto, 
    monto, 
    motivo 
  }: ActualizacionEstadoData): Promise<void> {
    if (!validateEmail(email)) {
      throw new Error(`Email inválido: ${email}`)
    }

    if (!nombreCompleto?.trim()) {
      throw new Error('Nombre completo es requerido')
    }

    const montoNumerico = parseMonto(monto)
    if (montoNumerico <= 0) {
      throw new Error('Monto debe ser un número positivo')
    }

    const montoFormateado = formatearMonto(montoNumerico)
    const subject = getSubjectActualizacionEstado(estado)
    
    const emailData = {
      to: email,
      from: EMAIL_CONFIG.from.email,
      subject,
      html: getActualizacionEstadoTemplate(estado, nombreCompleto, montoFormateado, motivo)
    }

    await sendEmail(emailData)
    emailLogger.success('ACTUALIZACION_ESTADO', email, { 
      estado, 
      monto: montoFormateado,
      motivo: motivo || 'N/A'
    })
  }
}

/**
 * Servicio para confirmación de cambio de contraseña
 */
export class CambioPasswordService {
  static async enviar(email: string): Promise<void> {
    if (!validateEmail(email)) {
      throw new Error(`Email inválido: ${email}`)
    }

    const emailData = {
      to: email,
      from: EMAIL_CONFIG.from.email,
      subject: 'Backstage Pagos::: Confirmación de cambio de contraseña',
      html: getConfirmacionCambioPasswordTemplate()
    }

    await sendEmail(emailData)
    emailLogger.success('CAMBIO_PASSWORD', email)
  }
}

/**
 * Servicio para tokens de recuperación
 */
export class TokenRecuperacionService {
  static async enviar({ email, token }: TokenRecuperacionData): Promise<void> {
    if (!validateEmail(email)) {
      throw new Error(`Email inválido: ${email}`)
    }

    if (!token?.trim()) {
      throw new Error('Token es requerido')
    }

    const recoveryLink = buildRecoveryLink(token)
    
    const emailData = {
      to: email,
      from: EMAIL_CONFIG.from.email,
      subject: 'Backstage Pagos::: Recuperación de contraseña',
      html: getTokenRecuperacionTemplate(recoveryLink)
    }

    await sendEmail(emailData)
    emailLogger.success('TOKEN_RECUPERACION', email, { hasToken: !!token })
  }
}