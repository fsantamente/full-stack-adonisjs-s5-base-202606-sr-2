import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   *
   * @param error - Excepción capturada durante el ciclo de vida de la petición; puede ser cualquier valor lanzado (no necesariamente una instancia de `Error`).
   * @param ctx - Contexto HTTP de la petición que falló, usado para construir la respuesta de error.
   * @returns La respuesta de error enviada al cliente, delegada en el manejo por defecto de `ExceptionHandler`.
   */
  async handle(error: unknown, ctx: HttpContext) {
    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   *
   * @param error - Excepción capturada durante el ciclo de vida de la petición; puede ser cualquier valor lanzado (no necesariamente una instancia de `Error`).
   * @param ctx - Contexto HTTP de la petición que falló, usado para enriquecer el reporte (p. ej. request id, ruta).
   * @returns Resuelve una vez completado el reporte del error; no produce ninguna respuesta HTTP.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
