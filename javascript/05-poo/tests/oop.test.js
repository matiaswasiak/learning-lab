import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  Course,
  ExpertStudent,
  FreeStudent,
} from "../lessons/01_prototypes_and_classes/01_prototypes_and_classes.js";
import { deepFreeze } from "../lessons/02_intermediate_oop/01_property_descriptors_and_deep_copy.js";

describe("POO en JavaScript (clases, campos privados y descriptors)", () => {
  it("FreeStudent solo puede aprobar cursos gratuitos y ExpertStudent todos", () => {
    const freeCourse = new Course({ name: "JS Básico", isFree: true });
    const paidCourse = new Course({ name: "JS POO", isFree: false });
    const free = new FreeStudent({ name: "Ana", email: "ana@test.com" });
    const expert = new ExpertStudent({ name: "Matías", email: "m@test.com" });

    free.approveCourse(freeCourse);
    assert.deepEqual(free.approvedCourses, ["JS Básico"]);
    assert.throws(() => free.approveCourse(paidCourse), /requiere suscripción/);

    expert.approveCourse(paidCourse);
    assert.deepEqual(expert.approvedCourses, ["JS POO"]);
  });

  it("getter approvedCourses devuelve copia defensiva (encapsulación)", () => {
    const student = new ExpertStudent({ name: "Matías", email: "m@test.com" });
    const leaked = student.approvedCourses;
    leaked.push("Hackeado");
    assert.deepEqual(student.approvedCourses, []);
  });

  it("deepFreeze congela objetos anidados en modo estricto", () => {
    const frozen = deepFreeze({ nested: { value: 1 } });
    assert.throws(() => {
      frozen.nested.value = 2;
    }, TypeError);
  });
});
