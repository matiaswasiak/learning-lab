/**
 * Lección 01 — Patrones oficiales de React 19 (`useActionState`, `useOptimistic`, `use`).
 *
 * Documentación oficial:
 * - https://react.dev/reference/react/useActionState
 * - https://react.dev/reference/react/useOptimistic
 * - https://react.dev/reference/react/use
 *
 * Nota: archivo de referencia JSX listo para proyectos Vite + React 19.
 */

import { Suspense, use, useActionState, useOptimistic } from 'react';

// 1. `useActionState`: elimina `useState` manuales para `loading`, `error` y `data` en formularios
export function NewsletterForm({ subscribeAction }) {
  const [state, formAction, isPending] = useActionState(
    async (_prevState, formData) => {
      const email = String(formData.get('email') ?? '').trim();
      if (!email.includes('@')) {
        return { ok: false, message: 'Ingresa un correo válido.' };
      }
      await subscribeAction(email);
      return { ok: true, message: `Suscripción confirmada para ${email}` };
    },
    { ok: false, message: '' },
  );

  return (
    <form action={formAction}>
      <label htmlFor="newsletter-email">Email</label>
      <input id="newsletter-email" name="email" type="email" required />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Enviando...' : 'Suscribirme'}
      </button>
      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}

// 2. `useOptimistic`: actualiza la lista de inmediato y revierte automáticamente si falla la mutación
export function OptimisticNotes({ notes, saveNote }) {
  const [optimisticNotes, addOptimisticNote] = useOptimistic(
    notes,
    (current, text) => [...current, { id: `temp-${Date.now()}`, text, pending: true }],
  );

  async function handleSubmit(formData) {
    const text = String(formData.get('note') ?? '').trim();
    if (!text) return;
    addOptimisticNote(text);
    await saveNote(text);
  }

  return (
    <section>
      <ul>
        {optimisticNotes.map((note) => (
          <li key={note.id}>
            {note.text} {note.pending && <small>(guardando...)</small>}
          </li>
        ))}
      </ul>
      <form action={handleSubmit}>
        <input name="note" placeholder="Nueva nota..." />
        <button type="submit">Agregar</button>
      </form>
    </section>
  );
}

// 3. `use(promise)` + `<Suspense>`: lee recursos asíncronos directamente durante el render
function CourseDetails({ coursePromise }) {
  const course = use(coursePromise);
  return <h3>{course.title}</h3>;
}

export function CourseCard({ coursePromise }) {
  return (
    <Suspense fallback={<p>Cargando curso...</p>}>
      <CourseDetails coursePromise={coursePromise} />
    </Suspense>
  );
}
