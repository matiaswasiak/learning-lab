/**
 * Proyecto Car Dealership — Entidades, DTOs y Errores de Dominio.
 * Refactorización limpia en TypeScript 6 del proyecto NestJS `car-dealership`.
 */

export interface Brand {
  readonly id: string;
  readonly name: string;
  readonly createdAt: string;
  readonly updatedAt?: string;
}

export interface Car {
  readonly id: string;
  readonly brandId: string;
  readonly model: string;
  readonly year: number;
}

export interface CreateBrandDto {
  readonly name: string;
}

export interface CreateCarDto {
  readonly brandId: string;
  readonly model: string;
  readonly year: number;
}

export interface UpdateCarDto {
  readonly brandId?: string;
  readonly model?: string;
  readonly year?: number;
}

export class DomainError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = new.target.name;
    this.code = code;
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super('VALIDATION_ERROR', message);
  }
}

export class NotFoundError extends DomainError {
  constructor(entity: string, id: string) {
    super('NOT_FOUND', `${entity} con id "${id}" no existe.`);
  }
}

export class ConflictError extends DomainError {
  constructor(message: string) {
    super('CONFLICT', message);
  }
}
