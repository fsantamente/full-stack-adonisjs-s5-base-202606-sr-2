import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Updating the "Accept" header to always accept "application/json" response
 * from the server. This will force the internals of the framework like
 * validator errors or auth errors to return a JSON response.
 */
export default class ForceJsonResponseMiddleware {
  /**
   * @param ctx - Contexto HTTP de la petición; se usa `request` para forzar la cabecera `Accept` antes de continuar la cadena.
   * @param next - Continuación de la cadena de middlewares/handler.
   * @returns El resultado de `next()`, tras haber forzado `Accept: application/json` en la petición entrante.
   */
  async handle({ request }: HttpContext, next: NextFn) {
    const headers = request.headers()
    headers.accept = 'application/json'

    return next()
  }
}
