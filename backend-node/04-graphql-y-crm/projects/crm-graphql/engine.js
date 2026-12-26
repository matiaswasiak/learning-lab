/**
 * Ejecutor GraphQL minimalista y educativo compatible con `{ query, variables }`.
 * Soporta selección de campos raíz (queries y mutations) y proyección de subcampos,
 * devolviendo el formato estándar de la especificación GraphQL: `{ data, errors }`.
 */

function projectSelection(value, fields) {
  if (!fields || fields.length === 0 || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => projectSelection(item, fields));
  }
  const projected = {};
  for (const field of fields) {
    if (Object.hasOwn(value, field)) {
      projected[field] = value[field];
    }
  }
  return projected;
}

// Parsea una operación simple del estilo:
//   query { obtenerProductos { id nombre precio } }
//   mutation { nuevoProducto(input: $input) { id nombre existencia } }
export function parseSimpleOperation(queryString) {
  const cleaned = queryString.replace(/#[^\n]*/g, '').trim();
  const headerMatch = /^(query|mutation)\s*(?:[A-Za-z_]\w*)?\s*(?:\([^)]*\))?\s*\{([\s\S]*)\}$/.exec(
    cleaned,
  );
  if (!headerMatch) {
    throw new Error('Operación GraphQL inválida: se esperaba query { ... } o mutation { ... }.');
  }

  const operationType = headerMatch[1] === 'mutation' ? 'Mutation' : 'Query';
  const body = headerMatch[2].trim();

  const fieldMatch = /^([A-Za-z_]\w*)\s*(?:\(([^)]*)\))?\s*(?:\{([^}]*)\})?$/.exec(body);
  if (!fieldMatch) {
    throw new Error('No se pudo parsear el campo raíz de la operación GraphQL.');
  }

  const fieldName = fieldMatch[1];
  const rawArgs = fieldMatch[2]?.trim() ?? '';
  const rawSelection = fieldMatch[3]?.trim() ?? '';

  const selection = rawSelection
    ? rawSelection
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return { operationType, fieldName, rawArgs, selection };
}

function resolveArgs(rawArgs, variables = {}) {
  if (!rawArgs) return {};
  const args = {};
  for (const pair of rawArgs.split(',')) {
    const [rawKey, rawVal] = pair.split(':').map((s) => s.trim());
    if (!rawKey || rawVal === undefined) continue;
    if (rawVal.startsWith('$')) {
      args[rawKey] = variables[rawVal.slice(1)];
    } else if (rawVal.startsWith('"') && rawVal.endsWith('"')) {
      args[rawKey] = rawVal.slice(1, -1);
    } else if (rawVal === 'true' || rawVal === 'false') {
      args[rawKey] = rawVal === 'true';
    } else if (!Number.isNaN(Number(rawVal))) {
      args[rawKey] = Number(rawVal);
    } else {
      args[rawKey] = rawVal;
    }
  }
  return args;
}

export async function executeGraphQL({ query, variables = {}, resolvers, context = {} }) {
  try {
    const { operationType, fieldName, rawArgs, selection } = parseSimpleOperation(query);
    const resolver = resolvers?.[operationType]?.[fieldName];
    if (typeof resolver !== 'function') {
      return {
        data: null,
        errors: [{ message: `Resolver no encontrado: ${operationType}.${fieldName}` }],
      };
    }

    const args = resolveArgs(rawArgs, variables);
    const result = await resolver(null, args, context);
    return {
      data: { [fieldName]: projectSelection(result, selection) },
    };
  } catch (err) {
    return {
      data: null,
      errors: [{ message: err instanceof Error ? err.message : String(err) }],
    };
  }
}
