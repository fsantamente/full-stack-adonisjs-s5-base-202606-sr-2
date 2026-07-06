# Auditoría de documentación — FlowSync / full-stack-adonisjs-master

Fecha: 2026-07-07. Alcance: todo el repo (`README.md`, `CLAUDE.md`, `docs/`,
`openspec/`, `backend/`, `frontend/`). Auditoría de solo lectura — no se ha
modificado ningún fichero de documentación ni de código como parte de este
análisis.

## 1. Tabla resumen

| Tipo de documentación | Estado | Observación | Ubicación |
|---|---|---|---|
| README.md de proyecto | 🟢 Completa | Cubre instalación, `.env`, migraciones y arranque de backend y frontend, más tabla de endpoints. Único hueco: no menciona los endpoints `/docs` y `/openapi` (Swagger) ya wireados en `routes.ts`. | `/README.md` |
| Arquitectura general | 🟡 Parcial o pobre | Existen diagramas C4 fieles al código (Mermaid y Structurizr), pero viven fuera de `docs/adr` y no están enlazados desde ningún índice — `docs/README.md` sigue diciendo que "se añaden en sesiones posteriores" aunque ya existen. | `docs/mermaid/`, `docs/mermaid/C4/`, `docs/Structurizr/C4/` |
| Documentación de la API / endpoints | 🟡 Parcial o pobre | Tabla manual en README correcta; Swagger dinámico wireado y funcional (`/openapi`, `/docs`), pero solo 1 de 7 endpoints tiene anotaciones ricas y, verificado en runtime, ni siquiera esas se reflejan en el spec generado. | `README.md` (tabla); `backend/start/routes.ts` + `backend/config/swagger.ts` (Swagger) |
| Docstrings TSDoc/JSDoc | 🟢 Completa | Todos los métodos públicos de controllers, middleware, exception handler y transformer tienen `@param`/`@returns`/`@throws` semánticos. | `backend/app/controllers/*.ts`, `middleware/*.ts`, `exceptions/handler.ts`, `transformers/user_transformer.ts` |
| Decisiones técnicas (ADRs) | 🟡 Parcial o pobre | Solo existe 1 ADR (VineJS vs Zod), bien formado (MADR completo). No hay ADR para otras decisiones relevantes (SQLite, access tokens vs JWT, React+Vite, OpenSpec). | `docs/adr/2026-07-06-uso-de-vinejs-para-validacion.md` |
| Guía operacional | 🔴 Inexistente | No hay Dockerfile, CI/CD, guía de despliegue, runbook de incidencias ni troubleshooting en ninguna parte del repo. | — |
| Convenciones de código | 🟢 Completa | `CLAUDE.md` documenta stack, comandos y convenciones; `backend/README.md` las reitera a nivel local. Matiz: anuncia una migración futura a `AGENTS.md` (symlink) que aún no existe. | `/CLAUDE.md`, `backend/README.md` |
| Especificación OpenSpec y trazabilidad | 🟡 Parcial o pobre | `authentication/spec.md` está 100% alineada con el código. `users/spec.md` documenta `GET /api/v1/users/active`, que **no existe** en `users_controller.ts` ni en `routes.ts` — divergencia real spec→código, verificada. | `openspec/specs/users/spec.md` vs `backend/app/controllers/users_controller.ts` |
| PRD (Product Requirements Document) *(tipo adicional)* | 🟢 Completa como visión, 🟡 como estado actual | Documento de producto completo y bien estructurado, pero describe módulos enteros (tareas, Google Calendar) que no existen aún en el código — es coherente como PRD, pero genera un gap grande frente al código si se lee sin ese contexto. | `docs/PRD.md` |
| Documentación autogenerada (TypeDoc) *(tipo adicional)* | 🟢 Completa | Configurada y funcional (`typedoc.json`), genera HTML sin errores. Ninguna de las dos carpetas de salida está en `.gitignore`. | `backend/typedoc.json`, `backend/docs/typedoc/`, `backend/docs/api-reference/` |

## 2. Informe estructurado por sección

### 2.1 README.md de proyecto
- **Estado:** 🟢 Completa
- **Observación:** Un desarrollador nuevo puede arrancar el proyecto sin preguntar: `npm install`, `cp .env.example .env`, `node ace generate:key`, `npm run migration:run`, `npm run dev` para backend y frontend están documentados paso a paso, con puertos y tabla de los 7 endpoints reales. Único punto a actualizar: no refleja los endpoints `/docs` y `/openapi` que ya existen en el código.

### 2.2 Arquitectura general
- **Estado:** 🟡 Parcial o pobre
- **Observación:** El contenido existe y es de buena calidad — diagrama C4 de contexto en Mermaid (`docs/mermaid/C4/c4-context-flowsync.md`), roadmap de journey (`docs/mermaid/roadmap-prd-flowsync.md`) y modelo C4 completo en Structurizr DSL (`docs/Structurizr/C4/workspace.dsl`). El problema es organizativo: nada de esto está en `docs/adr` (correcto, porque una ADR no debe contener arquitectura general) pero tampoco hay un índice que los conecte — `docs/README.md`, el índice de facto de la carpeta, todavía dice "ADRs y diagramas de arquitectura se añaden en sesiones posteriores", una afirmación ya desactualizada.

### 2.3 Documentación de la API / endpoints
- **Estado:** 🟡 Parcial o pobre
- **Observación:** Dos capas conviven. (a) La tabla manual en `README.md` es correcta y suficiente para los 7 endpoints existentes. (b) El spec OpenAPI generado dinámicamente (`GET /openapi`, `GET /docs` vía `adonis-autoswagger`) funciona (`200 OK` verificado), pero su contenido es pobre: de los 7 endpoints, solo `POST /account/login` tiene anotaciones `@summary`/`@description`/`@requestBody`/`@responseBody`, y al inspeccionar el YAML generado en runtime esas anotaciones **no aparecen** — el spec sigue mostrando el resumen autogenérico ("Create v1 (store)") en vez del texto personalizado. Los otros 6 endpoints no tienen ninguna anotación y su `requestBody`/`responses` están vacíos (`application/json: {}`), por lo que alguien que quiera integrarse contra la API sin leer el código tendría que adivinar payloads y shapes de respuesta.

### 2.4 Docstrings y comentarios significativos en código (TSDoc/JSDoc)
- **Estado:** 🟢 Completa
- **Observación:** Cobertura del 100% de los métodos públicos declarados en `backend/app/`: los 7 métodos de controllers, los 3 `handle` de middleware, `handle`/`report` del exception handler y `toJSON`/`collection` del transformer tienen `@param` semánticos, `@returns` (incluyendo cuándo un campo puede ser `null`) y `@throws` donde aplica. `user.ts` (modelo) y `validators/auth.ts` no declaran métodos propios (solo columnas y validators compilados), por lo que no había nada que documentar ahí.

### 2.5 Decisiones técnicas registradas (ADRs)
- **Estado:** 🟡 Parcial o pobre
- **Observación:** Existe un único ADR, bien escrito en formato MADR (contexto, alternativas consideradas, pros/contras de cada una): la elección de VineJS sobre Zod. Es una buena plantilla a seguir, pero no hay constancia de otras decisiones arquitectónicas igual de relevantes que sí están tomadas en el código (SQLite vs otro motor, access tokens vs JWT/sesiones, React+Vite vs meta-framework, adopción de OpenSpec) — no hay evidencia de que estas decisiones se hayan registrado ni de qué alternativas se descartaron.

### 2.6 Guía operacional
- **Estado:** 🔴 Inexistente
- **Observación:** No se encontró Dockerfile, `docker-compose.yml`, pipeline de CI/CD (`.github/workflows/`), guía de despliegue a ningún entorno, ni runbook de incidencias o troubleshooting en todo el repo. Toda la documentación operacional actual se limita a arranque en local para desarrollo.

### 2.7 Convenciones de código del proyecto
- **Estado:** 🟢 Completa
- **Observación:** `CLAUDE.md` en la raíz documenta el stack completo, comandos de backend/frontend, convenciones (lógica en controllers, validación siempre con VineJS, serialización siempre vía transformer, subpath imports) y el flujo OpenSpec, con una sección explícita de "No hacer". `backend/README.md` reitera lo mismo a nivel de ese paquete. Único matiz: `CLAUDE.md` anuncia que "en la Sesión 3" esta memoria se formalizará como `AGENTS.md` enlazado por symlink — ese fichero todavía no existe en el repo, es una promesa a futuro dentro del propio documento, no un hecho consumado.

### 2.8 Especificación OpenSpec y su trazabilidad con el código
- **Estado:** 🟡 Parcial o pobre
- **Observación:** `openspec/specs/authentication/spec.md` está perfectamente alineada con `new_accounts_controller.ts`, `access_tokens_controller.ts` y `profiles_controller.ts`: mismos endpoints, mismos status codes, mismo shape de respuesta. En cambio, `openspec/specs/users/spec.md` documenta el requirement "Listado de usuarios activos" (`GET /api/v1/users/active`, con 3 scenarios completos), que **no existe** en `users_controller.ts` (solo tiene `index` y `show`) ni en `backend/start/routes.ts`. Verificado explícitamente:
  ```
  git grep -n "active" -- openspec/                                        # sí aparece
  git grep -n "async active" -- backend/app/controllers/users_controller.ts # vacío
  git grep -n "users/active" -- backend/start/routes.ts                    # vacío
  ```
  Es una divergencia real y objetivamente verificable: la spec promete una capability (`GET /api/v1/users/active`) que el backend no expone, aunque el dato que la soportaría (`last_seen_at`) sí existe en el modelo y en la migración.

### 2.9 Tipos adicionales detectados

- **PRD (`docs/PRD.md`)** — 🟢 Completa como documento de producto (resumen ejecutivo, alcance, requisitos funcionales y no funcionales, riesgos, glosario), pero describe módulos completos (gestión de tareas, sincronización con Google Calendar) que no tienen ninguna implementación en el código actual. Es esperable en un PRD de visión, pero quien lo lea sin cruzarlo con el código puede asumir que esas funcionalidades ya existen.
- **Documentación autogenerada (TypeDoc)** — 🟢 Completa: `backend/typedoc.json` está configurado (entry points, tsconfig, `blockTags` personalizados para convivir con las anotaciones de AutoSwagger) y genera HTML sin errores ni warnings. Observación menor: las carpetas de salida (`backend/docs/typedoc/`, `backend/docs/api-reference/`) no están excluidas en `.gitignore`, a diferencia de otros artefactos generados (`backend/tmp`, `backend/build`).

## 3. Matriz visual

```mermaid
pie showData
    title Estado de la documentación (10 tipos auditados)
    "Completa" : 5
    "Parcial o pobre" : 5
    "Inexistente" : 1
```

*(Nota: el PRD se ha contado como "Completa" para este recuento, dado que cumple su función de documento de visión; su divergencia con el código está descrita aparte en la sección 2.9 y no es un problema del documento en sí.)*

| Tipo de documentación | 🟢 Completa | 🟡 Parcial/pobre | 🔴 Inexistente |
|---|:---:|:---:|:---:|
| README.md de proyecto | ✅ | | |
| Arquitectura general | | ✅ | |
| Documentación de la API | | ✅ | |
| Docstrings TSDoc/JSDoc | ✅ | | |
| ADRs | | ✅ | |
| Guía operacional | | | ✅ |
| Convenciones de código | ✅ | | |
| OpenSpec ↔ código | | ✅ | |
| PRD | ✅ | | |
| TypeDoc autogenerado | ✅ | | |

**Lectura rápida:** la documentación *para desarrolladores que ya están dentro del proyecto* (README, convenciones, TSDoc, TypeDoc) está sólida. La documentación *de cara afuera o de largo plazo* (arquitectura centralizada, ADRs sistemáticos, guía operacional, y la fiabilidad del contrato OpenSpec/OpenAPI) es el punto débil real de este repo.
