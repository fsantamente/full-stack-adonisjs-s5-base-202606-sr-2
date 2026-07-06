# Diagrama de contexto C4 (nivel 1) — FlowSync

Diagrama de contexto según el modelo C4, basado en el [PRD](../../PRD.md), el
[ADR de VineJS](../../adr/2026-07-06-uso-de-vinejs-para-validacion.md) y el
[roadmap del journey de usuario](../roadmap-prd-flowsync.md).

Los elementos marcados como **[Implementado]** existen hoy en el repo
(`backend/`, `frontend/`). El elemento marcado como
**[Planeado — PRD, no implementado]** corresponde a la integración con Google
Calendar descrita en el PRD (sección 3.5), para la cual no hay todavía ningún
cliente OAuth ni llamada a la API en el código.

```mermaid
C4Context
    title Diagrama de contexto — FlowSync (MVP)

    Person(usuario, "Usuario de FlowSync", "Profesional del conocimiento que gestiona sus tareas y quiere verlas reflejadas en su calendario. [PRD §2]")

    System(flowsync, "FlowSync", "Monorepo full-stack: SPA (frontend/, React 19 + Vite) + API JSON (backend/, AdonisJS 7). Auth por access tokens. [Implementado]")

    System_Ext(google_calendar, "Google Calendar", "Servicio externo de Google. FlowSync sincronizaría tareas con fecha límite como eventos vía OAuth 2.0. [Planeado — PRD §3.5, no implementado en el repo]")

    Rel(usuario, flowsync, "Se registra, inicia sesión y gestiona sus tareas", "HTTPS")
    Rel(flowsync, google_calendar, "Crear/actualizar/eliminar eventos de calendario a partir de tareas", "OAuth 2.0 / REST API")
    Rel(google_calendar, usuario, "Muestra los eventos sincronizados en el calendario del usuario")

    UpdateRelStyle(flowsync, google_calendar, $lineColor="grey", $textColor="grey")
```

## Notas de fidelidad al repo

- **FlowSync (sistema)**: refleja el monorepo real — `frontend/` (React 19 +
  Vite + React Router + Tailwind v4 + shadcn/ui) y `backend/` (AdonisJS 7 +
  Lucid + SQLite + VineJS + `@adonisjs/auth` con guard `api` de access tokens),
  tal como está documentado en `CLAUDE.md` y verificado en
  `backend/start/routes.ts` y `backend/app/controllers/`.
- **Usuario**: corresponde al perfil primario descrito en el PRD (sección 2),
  no a un rol distinto observado en el código (el repo no modela roles ni
  equipos — coherente con el alcance individual explícito del PRD, sección 1).
- **Google Calendar**: se incluye porque el PRD lo define como parte del
  alcance del MVP (sección 3.5) y como el mayor riesgo técnico (sección 7), pero
  se marca explícitamente como no implementado porque no existe integración
  OAuth, cliente de la API de Google, ni configuración relacionada en
  `backend/` o `frontend/` a fecha de este documento. No se incluyen otros
  sistemas externos (p. ej. Outlook o iCal) por estar explícitamente fuera de
  alcance del MVP (PRD, sección 1: "Qué NO incluye el MVP").
