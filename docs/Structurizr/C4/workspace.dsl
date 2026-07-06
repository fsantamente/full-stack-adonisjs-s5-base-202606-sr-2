workspace "FlowSync" "Modelo C4 (Structurizr DSL) del monorepo FlowSync, basado en el PRD, el ADR de VineJS y los diagramas Mermaid existentes en docs/." {

    !identifiers hierarchical

    model {
        usuario = person "Usuario de FlowSync" "Profesional del conocimiento que gestiona sus tareas y quiere verlas reflejadas en su calendario. [PRD §2]"

        flowsync = softwareSystem "FlowSync" "Monorepo full-stack para gestión de tareas sincronizadas con Google Calendar. [Implementado parcialmente: auth; PRD §1]" {

            spa = container "SPA" "Interfaz web de usuario. React 19 + TypeScript + Vite + React Router + Tailwind v4 + shadcn/ui. [Implementado]" "frontend/ (React 19 + Vite)" "Web Browser"

            api = container "API" "API JSON de la aplicación. Expone /api/v1: auth por access tokens (registro, login, logout, perfil, listado de usuarios) y health check. [Implementado]" "backend/ (AdonisJS 7 + TypeScript)"

            database = container "Base de datos" "Almacena usuarios y access tokens. [Implementado]" "SQLite vía better-sqlite3, acceso mediante Lucid ORM" "Database"

            usuario -> spa "Usa" "HTTPS"
            spa -> api "Hace peticiones JSON a /api/v1 (fetch, VITE_API_URL)" "HTTPS/JSON"
            api -> database "Lee y escribe" "Lucid ORM / knex"
        }

        googleCalendar = softwareSystem "Google Calendar" "Servicio externo de Google. Sincronizaría tareas con fecha límite como eventos de calendario. [Planeado — PRD §3.5, no implementado en el repo: no hay cliente OAuth ni llamadas a la API de Google en backend/ ni frontend/]" "External System"

        usuario -> googleCalendar "Ve los eventos sincronizados en su calendario" "[Planeado]"
        flowsync.api -> googleCalendar "Crea/actualiza/elimina eventos a partir de tareas" "OAuth 2.0 / REST API [Planeado]"
    }

    views {
        systemContext flowsync "SystemContext" {
            include *
            autoLayout
            description "Diagrama de contexto: FlowSync, su usuario y Google Calendar como sistema externo planeado."
        }

        container flowsync "Containers" {
            include *
            autoLayout
            description "Diagrama de contenedores: SPA, API y base de datos, tal como existen hoy en frontend/ y backend/."
        }

        styles {
            element "Software System" {
                background #1f6f43
                color #ffffff
            }
            element "External System" {
                background #5a4a9c
                color #ffffff
            }
            element "Person" {
                shape person
                background #2b6cb0
                color #ffffff
            }
            element "Database" {
                shape cylinder
            }
            element "Web Browser" {
                shape webbrowser
            }
        }
    }
}
