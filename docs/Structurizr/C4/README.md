# Modelo C4 en Structurizr DSL — FlowSync

[`workspace.dsl`](workspace.dsl) modela el sistema en dos niveles C4 (contexto y
contenedores), basado en el [PRD](../../PRD.md), el
[ADR de VineJS](../../adr/2026-07-06-uso-de-vinejs-para-validacion.md) y los
diagramas Mermaid ya existentes en [`docs/mermaid/`](../../mermaid/) (el
flowchart de journey y el diagrama de contexto C4).

## Cómo visualizarlo

Con [Structurizr Lite](https://docs.structurizr.com/lite) (Docker):

```bash
docker run -it --rm -p 8080:8080 -v "$(pwd)/docs/Structurizr/C4:/usr/local/structurizr" structurizr/lite
```

Luego abrir `http://localhost:8080` y seleccionar las vistas `SystemContext` y
`Containers`.

## Notas de fidelidad al repo

- **Persona `usuario`**: perfil primario del PRD (sección 2). El repo no modela
  roles ni equipos, coherente con el alcance individual explícito del PRD
  (sección 1).
- **Sistema `flowsync`** y sus tres contenedores:
  - `spa`: `frontend/` — React 19 + TypeScript + Vite + React Router +
    Tailwind v4 + shadcn/ui (`CLAUDE.md`).
  - `api`: `backend/` — AdonisJS 7 + TypeScript. Expone `/api/v1` con auth por
    access tokens (registro, login, logout, perfil, listado de usuarios) y
    health check, verificado en `backend/start/routes.ts` y
    `backend/app/controllers/`.
  - `database`: SQLite vía `better-sqlite3`, accedida por Lucid ORM, según
    `backend/config/database.ts` y las migraciones
    `1700000000000_create_users_table.ts` y
    `1700000000001_create_access_tokens_table.ts`.
  - La relación `spa -> api` se verificó en
    `frontend/src/services/authService.ts` (uso de `fetch` contra
    `VITE_API_URL`, por defecto `http://localhost:3333/api/v1`).
- **Sistema externo `googleCalendar`**: incluido porque el PRD lo define como
  parte del alcance del MVP (sección 3.5) y como el mayor riesgo técnico
  (sección 7), pero marcado explícitamente como **planeado, no implementado**:
  no existe cliente OAuth, credenciales ni llamadas a la API de Google en
  `backend/` ni `frontend/` a fecha de este documento. No se incluye ningún
  otro sistema externo (p. ej. Outlook, iCal) por estar fuera de alcance
  explícito del MVP (PRD, sección 1).
- No se modela ningún contenedor de gestión de tareas (`Task`) ni de
  sincronización, ya que no existe migración, modelo, controller ni validador
  correspondiente en el repo — consistente con
  [`docs/mermaid/roadmap-prd-flowsync.md`](../../mermaid/roadmap-prd-flowsync.md).
