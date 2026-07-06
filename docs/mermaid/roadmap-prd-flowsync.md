# Roadmap del journey de usuario — FlowSync MVP

Diagrama de flujo del recorrido completo de usuario descrito en el [PRD](../PRD.md).
Los nodos marcados como **[Implementado]** existen hoy en el código del backend
(`backend/app`, `backend/start/routes.ts`, `backend/database/migrations`). Los nodos
marcados como **[Planeado — PRD, no implementado]** corresponden a requisitos
funcionales del PRD (secciones 3.2 a 3.5) para los que todavía no hay modelo,
controller, ruta ni migración en el repo.

```mermaid
flowchart TD
    Start([Visitante llega a FlowSync]) --> Register[Registrarse con email + contraseña\n≥8 caracteres<br/>**Implementado**<br/>NewAccountsController]
    Register -->|email ya registrado| RegisterError[Mensaje: email ya existe,<br/>ofrece ir a login<br/>**Planeado — PRD 3.1**]
    Register -->|éxito| Onboarding[Pantalla de bienvenida / onboarding mínimo<br/>**Planeado — PRD 3.1**]

    Start --> Login[Iniciar sesión con email + contraseña<br/>**Implementado**<br/>AccessTokensController]
    Login --> Session[Sesión mediante access token<br/>**Implementado**<br/>guard api / middleware.auth]

    Onboarding --> CreateTask
    Session --> Profile[Ver perfil de la cuenta<br/>**Implementado**<br/>ProfilesController]
    Session --> UsersList[Listar / ver usuarios<br/>**Implementado**<br/>UsersController]

    Session --> CreateTask[Crear tarea: título obligatorio,<br/>descripción y fecha límite opcionales<br/>**Planeado — PRD 3.2**]
    CreateTask -->|nace en estado| PendingState[[estado: pending]]
    CreateTask --> TaskList[Ver listado de tareas<br/>**Planeado — PRD 3.2**]
    TaskList --> EditTask[Editar cualquier campo de una tarea<br/>**Planeado — PRD 3.2**]
    TaskList --> DeleteTask[Borrar tarea<br/>**Planeado — PRD 3.2**]
    TaskList --> ChangeState[Cambiar estado: pending / completed / archived<br/>**Planeado — PRD 3.2**]
    TaskList --> FilterTasks[Filtrar tareas por estado<br/>**Planeado — PRD 3.3**]
    TaskList -->|sin tareas| EmptyState[Estado vacío con invitación<br/>a crear la primera tarea<br/>**Planeado — PRD 3.3**]

    TaskList --> ExportCSV[Exportar tareas a CSV<br/>título, descripción, estado, fecha límite<br/>**Planeado — PRD 3.4**]

    Session --> ConnectGoogle[Conectar cuenta de Google<br/>OAuth 2.0<br/>**Planeado — PRD 3.5**]
    ConnectGoogle --> GoogleSync{¿Tarea tiene fecha límite?}
    GoogleSync -->|sí| CreateEvent[Crear/actualizar evento<br/>en Google Calendar<br/>**Planeado — PRD 3.5**]
    ChangeState -->|completada o borrada| DeleteEvent[Eliminar / marcar evento<br/>correspondiente en Google Calendar<br/>**Planeado — PRD 3.5**]
    EditTask -->|cambia fecha| UpdateEvent[Actualizar evento<br/>en Google Calendar<br/>**Planeado — PRD 3.5**]
    ConnectGoogle --> Disconnect[Desconectar cuenta de Google<br/>en cualquier momento<br/>no borra tareas ya creadas<br/>**Planeado — PRD 3.5**]
    GoogleSync -->|API de Google falla| RetrySync[Tarea se guarda igual;<br/>reintento posterior<br/>**Planeado — PRD 3.5, nota de riesgo §7**]

    Session --> Logout[Cerrar sesión<br/>**Implementado**<br/>AccessTokensController.destroy]

    classDef implemented fill:#1f6f43,stroke:#144e2f,color:#ffffff;
    classDef planned fill:#5a4a9c,stroke:#3d3170,color:#ffffff;

    class Register,Session,Login,Profile,UsersList,Logout implemented;
    class RegisterError,Onboarding,CreateTask,PendingState,TaskList,EditTask,DeleteTask,ChangeState,FilterTasks,EmptyState,ExportCSV,ConnectGoogle,GoogleSync,CreateEvent,DeleteEvent,UpdateEvent,Disconnect,RetrySync planned;
```

## Notas de fidelidad al repo

- **Implementado** se basa en `backend/start/routes.ts`, los controllers en
  `backend/app/controllers/` (`new_accounts_controller.ts`,
  `access_tokens_controller.ts`, `profiles_controller.ts`, `users_controller.ts`,
  `health_controller.ts`) y las migraciones existentes
  (`1700000000000_create_users_table.ts`,
  `1700000000001_create_access_tokens_table.ts`). El único modelo Lucid presente
  es `User` (`backend/app/models/user.ts`).
- **Planeado** corresponde a los requisitos funcionales 3.1 (parcial: mensaje de
  email duplicado y onboarding aún no verificados en código), 3.2, 3.3, 3.4 y 3.5
  del [PRD](../PRD.md). No existe migración, modelo, controller ni validador para
  `Task` ni para la integración con Google Calendar en el repo a fecha de este
  documento.
- La validación de input (registro/login) usa VineJS
  (`backend/app/validators/auth.ts`), conforme a la decisión registrada en
  [ADR: Uso de VineJS para validación](../adr/2026-07-06-uso-de-vinejs-para-validacion.md).
