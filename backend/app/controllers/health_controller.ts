import type { HttpContext } from '@adonisjs/core/http'

export default class HealthController {
  /**
   * GET /api/v1/health
   * Endpoint de liveness. Creado en la Sesión 2 mediante el flujo OpenSpec.
   *
   * @param ctx - Contexto HTTP de la petición; se usa `response` para construir la respuesta.
   * @returns Respuesta JSON con `status: 'ok'`, consumida por sistemas de monitorización para verificar disponibilidad del servicio.
   */
  async index({ response }: HttpContext) {
    return response.ok({ status: 'ok' })
  }
}
