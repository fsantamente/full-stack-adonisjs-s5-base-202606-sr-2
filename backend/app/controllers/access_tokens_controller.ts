import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { loginValidator } from '#validators/auth'
import { UserTransformer } from '#transformers/user_transformer'

export default class AccessTokensController {
  /**
   * @login
   * @summary Iniciar sesión
   * @description Autentica al usuario y devuelve un token de acceso opaco.
   * El token tiene formato oat_* y debe enviarse como Bearer token en
   * los headers de las peticiones autenticadas.
   * @requestBody <LoginRequest>
   * @responseBody 200 - <LoginResponse> - Token generado correctamente
   * @responseBody 400 - { message: string } - Credenciales inválidas
   * @responseBody 422 - <ValidationError[]> - Error de validación VineJS
   *
   * @param ctx - Contexto HTTP de la petición; `request` aporta las credenciales y `response` construye la respuesta.
   * @returns Respuesta 200 con el usuario autenticado (serializado vía `UserTransformer`) y un access token nuevo con prefijo `oat_`.
   * @throws Error de validación VineJS (422) si el payload no cumple `loginValidator`.
   * @throws Excepción de credenciales inválidas si el email no existe o la contraseña no coincide.
   */
  async store({ request, response }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)

    const user = await User.verifyCredentials(email, password)

    user.lastSeenAt = DateTime.now()
    await user.save()

    const token = await User.accessTokens.create(user)

    return response.ok({
      user: UserTransformer.toJSON(user),
      token: token.value!.release(),
    })
  }

  /**
   * POST /account/logout
   * Revoca el token usado en la petición actual.
   *
   * @param ctx - Contexto HTTP de la petición; `auth` resuelve el usuario y el token actual, `response` construye la respuesta.
   * @returns Respuesta 200 con `{ revoked: true }` una vez eliminado el access token de la petición.
   * @throws Si no hay un usuario autenticado en el contexto (no debería ocurrir en la práctica: la ruta está protegida por `middleware.auth()`).
   */
  async destroy({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const token = user.currentAccessToken
    await User.accessTokens.delete(user, token.identifier)

    return response.ok({ revoked: true })
  }
}
