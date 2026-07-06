# Uso de VineJS para validación en lugar de Zod

* Status: aceptada
* Deciders: equipo FlowSync
* Date: 2026-07-06

Technical Story: definición del enfoque de validación de input para el backend del MVP de FlowSync (registro/login, CRUD de tareas, conexión con Google Calendar) — ver [PRD](../PRD.md).

## Contexto y planteamiento del problema

FlowSync se construye sobre AdonisJS 7 (TypeScript) + Lucid ORM. Todo input de usuario (registro, login, creación/edición de tareas, filtros) necesita validarse antes de llegar a los controllers y modelos, devolviendo errores claros y comprensibles al usuario (requisito no funcional del PRD, sección 4: "Errores claros").

¿Con qué librería validamos el input en el backend: VineJS o Zod?

## Factores de decisión

* Integración nativa con AdonisJS 7 y con los modelos Lucid.
* Curva de aprendizaje y conocimiento previo del equipo.
* Boilerplate necesario para conectar validación ↔ tipos ↔ modelos.
* Dependencias adicionales a mantener en el proyecto.

## Opciones consideradas

* VineJS
* Zod

## Resultado de la decisión

Opción elegida: "VineJS", porque AdonisJS 7 lo incluye de forma nativa y tiene integración directa con los modelos Lucid, lo que reduce el boilerplate frente a conectar Zod manualmente con los tipos de AdonisJS. Además, el equipo ya conoce su sintaxis por haber trabajado con la guía oficial de AdonisJS v6.

### Consecuencias

* Positivas: cero dependencias adicionales; validators viven en `app/validators/` siguiendo la convención ya establecida en el proyecto (ver `CLAUDE.md`); menor fricción para el equipo al reutilizar conocimiento previo; integración directa con Lucid reduce el boilerplate de sincronizar tipos.
* Negativas: acoplamiento a la librería de validación propia del framework (menor portabilidad si en el futuro se migra fuera de AdonisJS); ecosistema y comunidad más pequeños que los de Zod, con menos recursos de terceros disponibles.

## Pros y contras de las opciones

### VineJS

* Bueno, porque viene integrado de forma nativa en AdonisJS 7.
* Bueno, porque tiene integración directa con los modelos Lucid.
* Bueno, porque el equipo ya conoce su sintaxis.
* Malo, porque es específico del ecosistema AdonisJS (menor adopción fuera de él).

### Zod

* Bueno, porque es una librería de validación muy popular y con gran ecosistema.
* Malo, porque introduce una dependencia adicional al proyecto.
* Malo, porque requiere integración manual con los tipos de AdonisJS, lo que implica más boilerplate.
