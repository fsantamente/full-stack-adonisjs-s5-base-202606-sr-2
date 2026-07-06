import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { signupValidator } from '#validators/auth'
import { UserTransformer } from '#transformers/user_transformer'

export default class NewAccountsController {
  /**
   * POST /account/register
   * Crea una cuenta nueva y devuelve el usuario + un access token.
   *
   * @param ctx - Contexto HTTP de la petición; `request` aporta el payload a validar y `response` construye la respuesta.
   * @returns Respuesta 201 con el usuario recién creado (serializado vía `UserTransformer`) y un access token listo para usarse como Bearer token.
   * @throws Error de validación VineJS (422) si el payload no cumple `signupValidator` — incluye el caso de email ya registrado, verificado vía `.unique()`.
   */
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(signupValidator)

    const user = await User.create(data)
    const token = await User.accessTokens.create(user)

    return response.created({
      user: UserTransformer.toJSON(user),
      token: token.value!.release(),
    })
  }
}
