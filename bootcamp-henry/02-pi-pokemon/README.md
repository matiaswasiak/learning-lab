# 02 — PI-Pokemon (Proyecto Individual de Graduación SoyHenry, 2022)

Proyecto final individual desarrollado por **Matías Wasiak** para la graduación del bootcamp Full-Stack de **SoyHenry (2022)**, documentado como caso de estudio y refactorizado en **Node.js 24** para poder ejecutarse y probarse 100% offline.

## Arquitectura original vs versión modernizada en `learning-lab`

| Capa | Stack original (2022) | Refactorización en `learning-lab` (2026) |
|---|---|---|
| API HTTP | Express + rutas `/pokemons`, `/types` | `node:http` hardened (cabeceras de seguridad, límite de payload, timeouts) |
| Persistencia | PostgreSQL + Sequelize (relación N:M `Pokemon <-> Type`) | Repositorio desacoplado (`InMemoryPokemonStore`) con el mismo contrato relacional N:M |
| Fuente externa | Axios → PokéAPI v2 | Adaptador inyectable (`ExternalPokedexSource`) testeable sin red |
| Pruebas | Mocha / Supertest | `node:test` + `fetch` real contra puerto efímero |

## Endpoints implementados

* `GET /pokemons` — Lista unificada (API + DB) con soporte de filtros (`?type=fire&origin=db`), ordenamiento (`?sort=attack&order=desc`) y paginación (`?page=1&limit=12`).
* `GET /pokemons?name=pikachu` — Búsqueda por nombre exacto/normalizado.
* `GET /pokemons/:id` — Detalle de un Pokémon (ID numérico de API o UUID de DB).
* `POST /pokemons` — Crea un Pokémon en DB validando estadísticas (`hp`, `attack`, `defense`, `speed`, `height`, `weight`) y asociando tipos válidos (N:M).
* `GET /types` — Lista de tipos disponibles.

## Ejecución

```bash
node --test tests/02-pi-pokemon.test.js
```

> Ver [`.env.example`](./.env.example) para las variables de conexión usadas al desplegar con PostgreSQL.
