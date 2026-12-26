/**
 * Lección 01 — Patrones modernos de React Native + Expo (New Architecture / Fabric).
 *
 * Documentación oficial:
 * - https://reactnative.dev/docs/architecture/overview
 * - https://reactnative.dev/docs/flatlist
 * - https://reactnative.dev/docs/pressable
 */

// Ejemplo de referencia TSX (requiere runtime Expo / React Native para renderizar en móvil):
//
// import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
//
// export function GoalList({ goals, onDeleteGoal }) {
//   return (
//     <FlatList
//       data={goals}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => (
//         <Pressable
//           accessibilityRole="button"
//           onPress={() => onDeleteGoal(item.id)}
//           style={({ pressed }) => [styles.item, pressed && styles.pressed]}
//         >
//           <Text style={styles.text}>{item.text}</Text>
//         </Pressable>
//       )}
//     />
//   );
// }

export const RN_ARCHITECTURE_PILLARS = Object.freeze([
  'Fabric (C++ synchronous renderer)',
  'TurboModules + JSI (direct native calls without JSON bridge)',
  'Bridgeless Mode + Codegen (compile-time native specs)',
]);
