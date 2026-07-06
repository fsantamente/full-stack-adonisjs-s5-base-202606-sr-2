import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { UserTransformer } from '#transformers/user_transformer'

export default class UsersController {
  /**
   * GET /api/v1/users
   * Lista todos los usuarios. Requiere autenticación.
   *
   * @param ctx - Contexto HTTP de la petición; se usa `response` para construir la respuesta.
   * @returns Respuesta 200 con la colección completa de usuarios (serializados vía `UserTransformer`), ordenada por fecha de creación descendente; array vacío si no hay usuarios.
   */
  async index({ response }: HttpContext) {
    const users = await User.query().orderBy('created_at', 'desc')
    return response.ok({ users: UserTransformer.collection(users) })
  }

  /**
   * GET /api/v1/users/:id
   * Devuelve un usuario por id. Requiere autenticación.
   *
   * @param ctx - Contexto HTTP de la petición; `params.id` identifica el usuario a buscar y `response` construye la respuesta.
   * @returns Respuesta 200 con el usuario encontrado, serializado vía `UserTransformer`.
   * @throws Excepción "row not found" si no existe ningún usuario con el `id` indicado (se traduce en una respuesta 404).
   */
  async show({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.id)
    return response.ok({ user: UserTransformer.toJSON(user) })
  }

  /*
  |----------------------------------------------------------------------
  | NOTA PARA EL FORMADOR:
  | El endpoint GET /api/v1/users/active (usuarios vistos en las
  | últimas 24h) se implementa EN VIVO durante la demo de la Sesión 3
  | aplicando el flujo Explore-Plan-Execute. No lo pre-implementes aquí.
  |----------------------------------------------------------------------
  */
}
