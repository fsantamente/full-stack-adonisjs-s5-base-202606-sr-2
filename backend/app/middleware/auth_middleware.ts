import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import type { Authenticators } from '@adonisjs/auth/types'

/**
 * Auth middleware: protege rutas verificando el access token
 * en la cabecera Authorization: Bearer <token>.
 */
export default class AuthMiddleware {
  redirectTo = '/login'

  /**
   * @param ctx - Contexto HTTP de la petición; se usa `ctx.auth` para verificar el access token de la cabecera Authorization.
   * @param next - Continuación de la cadena de middlewares/handler; se invoca solo si la autenticación es exitosa.
   * @param options - Lista opcional de guards a probar en orden (por defecto, el guard configurado en `config/auth.ts`).
   * @returns El resultado de `next()`, es decir, la respuesta generada por el resto de la cadena de middlewares o el controller.
   * @throws Excepción de autenticación si el access token falta, es inválido o ha expirado.
   */
  async handle(
    ctx: HttpContext,
    next: NextFn,
    options: {
      guards?: (keyof Authenticators)[]
    } = {}
  ) {
    await ctx.auth.authenticateUsing(options.guards, { loginRoute: this.redirectTo })
    return next()
  }
}
