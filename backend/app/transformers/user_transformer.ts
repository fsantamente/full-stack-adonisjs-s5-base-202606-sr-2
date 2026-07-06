import type User from '#models/user'

/**
 * Da forma a la representación pública de un usuario.
 * Centraliza la serialización para no exponer campos sensibles
 * y mantener una única fuente de verdad del shape de salida.
 */
export class UserTransformer {
  /**
   * @param user - Instancia del modelo a serializar.
   * @returns Representación pública del usuario, sin el campo `password`; `lastSeenAt` es `null` si el usuario nunca ha iniciado sesión, y `createdAt` es `null` solo si el modelo aún no se ha persistido.
   */
  static toJSON(user: User) {
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      lastSeenAt: user.lastSeenAt?.toISO() ?? null,
      createdAt: user.createdAt?.toISO() ?? null,
    }
  }

  /**
   * @param users - Colección de instancias a serializar.
   * @returns Array con la representación pública de cada usuario, en el mismo orden que `users`; array vacío si `users` está vacío.
   */
  static collection(users: User[]) {
    return users.map((user) => UserTransformer.toJSON(user))
  }
}
