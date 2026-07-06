import type { HttpContext } from '@adonisjs/core/http'
import { UserTransformer } from '#transformers/user_transformer'

export default class ProfilesController {
  /**
   * GET /account/profile
   * Devuelve el usuario autenticado. Requiere Bearer token.
   *
   * @param ctx - Contexto HTTP de la petición; `auth` resuelve el usuario asociado al access token de la cabecera Authorization.
   * @returns Respuesta 200 con el perfil del usuario autenticado, serializado vía `UserTransformer`.
   * @throws Si no hay un usuario autenticado en el contexto (no debería ocurrir en la práctica: la ruta está protegida por `middleware.auth()`).
   */
  async show({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    return response.ok({ user: UserTransformer.toJSON(user) })
  }
}
