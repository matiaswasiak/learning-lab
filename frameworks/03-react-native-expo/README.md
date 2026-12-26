# 03 — React Native y Expo (New Architecture: Fabric + TurboModules)

Consolida `RNCourse` (Goal Tracker) y `RNGame` (Guess My Number) alineados con la **New Architecture obligatoria** de React Native (RN 0.82+ / Expo SDK actual: **Fabric**, **TurboModules/JSI**, **Bridgeless Mode** y **Codegen**).

## Pilares de la New Architecture

* **Fabric:** renderer en C++ con layout síncrono y soporte nativo para Concurrent React (`Suspense`, Transitions, `useLayoutEffect`).
* **TurboModules + JSI:** comunicación directa entre JS y código nativo sin serialización JSON por el antiguo bridge asíncrono, con carga diferida (lazy loading).
* **Codegen:** contratos tipados en build-time entre TypeScript y C++/Swift/Kotlin.

## Contenido

* [`lessons/01_componentes_y_new_architecture.tsx`](./lessons/01_componentes_y_new_architecture.tsx) — Referencia moderna de componente Expo/RN usando `FlatList`, `Pressable`, `StyleSheet` y estado tipado.
* [`projects/guess-number-game/engine.js`](./projects/guess-number-game/engine.js) — Motor puro de `RNGame`: estrategia de búsqueda binaria, detección de pistas contradictorias (`"Don't lie!"`) y registro de rondas.
* [`projects/goal-tracker/store.js`](./projects/goal-tracker/store.js) — Lógica pura de `RNCourse`: alta/validación/completado/eliminación de objetivos.

## Verificación

```bash
node --test tests/03-react-native.test.js
```

## Referencias oficiales

* [React Native Architecture Overview](https://reactnative.dev/docs/architecture/overview)
* [Expo Documentation](https://docs.expo.dev/)
