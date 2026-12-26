/**
 * Lección 02 — Utility Types, Mapped Types, Conditional Types (`infer`) y Template Literals.
 *
 * Documentación oficial:
 * - Utility Types: https://www.typescriptlang.org/docs/handbook/utility-types.html
 * - Conditional Types: https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
 * - Template Literal Types: https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html
 */

export interface Task {
  readonly id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  readonly createdAt: string;
}

// 1. Utility Types para DTOs sin duplicar definiciones
export type CreateTaskDto = Omit<Task, 'id' | 'createdAt' | 'completed'>;
export type UpdateTaskDto = Partial<Pick<Task, 'title' | 'completed' | 'priority'>>;
export type TaskSummary = Readonly<Pick<Task, 'id' | 'title' | 'completed'>>;

// 2. Mapped Type recursivo: inmutabilidad profunda a nivel de tipos + runtime
export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

export function deepFreeze<T extends object>(obj: T): DeepReadonly<T> {
  const clone = structuredClone(obj);
  const stack: unknown[] = [clone];

  while (stack.length > 0) {
    const current = stack.pop();
    if (typeof current === 'object' && current !== null && !Object.isFrozen(current)) {
      Object.freeze(current);
      for (const value of Object.values(current as Record<string, unknown>)) {
        if (typeof value === 'object' && value !== null) {
          stack.push(value);
        }
      }
    }
  }

  return clone as DeepReadonly<T>;
}

// 3. Template Literal Types: tipado estricto de nombres de eventos y rutas HTTP
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type ApiVersion = 'v1' | 'v2';
export type ApiEndpoint = `${HttpMethod} /api/${ApiVersion}/${string}`;

export type DomainEventName<EntityName extends string> =
  `${EntityName}:${'created' | 'updated' | 'deleted'}`;

export type TaskEvent = DomainEventName<'task'>;

// 4. Conditional Type con `infer`: extrae el tipo resuelto de una función async
export type AsyncReturnType<Fn> = Fn extends (...args: never[]) => Promise<infer R>
  ? R
  : never;

export function applyTaskPatch(task: Task, patch: UpdateTaskDto): Task {
  return {
    ...task,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.completed !== undefined ? { completed: patch.completed } : {}),
    ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
  };
}

export function buildEndpoint(
  method: HttpMethod,
  version: ApiVersion,
  resource: string,
): ApiEndpoint {
  const clean = resource.replace(/^\/+/, '');
  return `${method} /api/${version}/${clean}`;
}

const argv1 = (globalThis as { process?: { argv?: string[] } }).process?.argv?.[1];
if (argv1 && import.meta.url.endsWith(argv1)) {
  const frozenConfig = deepFreeze({
    retries: 3,
    endpoints: { tasks: buildEndpoint('GET', 'v2', 'tasks') },
  });
  const event: TaskEvent = 'task:created';
  console.log('Config congelada:', frozenConfig);
  console.log('Evento tipado:', event);
}
