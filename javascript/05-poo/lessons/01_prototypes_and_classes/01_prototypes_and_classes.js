/**
 * Lección 01.1 — Clases modernas, campos privados (`#`), getters/setters, herencia y polimorfismo.
 *
 * En JS, `class` es azúcar sintáctico sobre el sistema de prototipos, pero con capacidades
 * nativas clave como campos privados reales (`#field`, inaccesibles incluso por reflexión).
 *
 * Documentación oficial (MDN):
 * - Classes:          https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
 * - Private elements: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements
 */

export class Course {
  #name;
  constructor({ name, isFree = false, lang = "es" }) {
    if (!name?.trim()) throw new Error("El curso debe tener nombre.");
    this.#name = name.trim();
    this.isFree = isFree;
    this.lang = lang;
  }

  get name() {
    return this.#name;
  }
}

export class Student {
  #approvedCourses = [];

  constructor({ name, email }) {
    this.name = name;
    this.email = email;
  }

  get approvedCourses() {
    return [...this.#approvedCourses]; // Copia defensiva (evita mutación externa)
  }

  approveCourse(course) {
    this.#approvedCourses.push(course.name);
    return `${this.name} aprobó '${course.name}'`;
  }
}

export class FreeStudent extends Student {
  approveCourse(course) {
    if (!course.isFree) {
      throw new Error(`'${course.name}' requiere suscripción paga.`);
    }
    return super.approveCourse(course);
  }
}

export class ExpertStudent extends Student {
  approveCourse(course) {
    return super.approveCourse(course);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const jsFree = new Course({ name: "Fundamentos de JS", isFree: true });
  const jsPro = new Course({ name: "POO Intermedio en JS", isFree: false });

  const freeUser = new FreeStudent({ name: "Ana", email: "ana@example.com" });
  const expertUser = new ExpertStudent({ name: "Matías", email: "matias@example.com" });

  console.log(freeUser.approveCourse(jsFree));
  try {
    freeUser.approveCourse(jsPro);
  } catch (err) {
    console.log("Regla polimórfica bloqueó:", err.message);
  }
  console.log(expertUser.approveCourse(jsPro));
}
