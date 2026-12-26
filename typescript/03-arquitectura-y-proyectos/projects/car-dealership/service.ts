/**
 * Proyecto Car Dealership — Servicios de dominio con validación de DTOs y seeding.
 */

import {
  ConflictError,
  NotFoundError,
  ValidationError,
  type Brand,
  type Car,
  type CreateBrandDto,
  type CreateCarDto,
  type UpdateCarDto,
} from './domain.ts';

const CURRENT_MAX_YEAR = new Date().getUTCFullYear() + 1;

export class CarDealershipService {
  readonly #brands = new Map<string, Brand>();
  readonly #cars = new Map<string, Car>();
  readonly #idGenerator: () => string;

  constructor(idGenerator: () => string = () => crypto.randomUUID()) {
    this.#idGenerator = idGenerator;
  }

  // --- Brands ---

  createBrand(dto: CreateBrandDto): Brand {
    const normalized = dto.name.trim();
    if (normalized.length < 2) {
      throw new ValidationError('El nombre de la marca debe tener al menos 2 caracteres.');
    }

    const exists = Array.from(this.#brands.values()).some(
      (b) => b.name.toLowerCase() === normalized.toLowerCase(),
    );
    if (exists) {
      throw new ConflictError(`La marca "${normalized}" ya está registrada.`);
    }

    const brand: Brand = {
      id: this.#idGenerator(),
      name: normalized,
      createdAt: new Date().toISOString(),
    };
    this.#brands.set(brand.id, brand);
    return { ...brand };
  }

  listBrands(): readonly Brand[] {
    return Array.from(this.#brands.values(), (b) => ({ ...b }));
  }

  getBrandById(id: string): Brand {
    const brand = this.#brands.get(id);
    if (!brand) throw new NotFoundError('Brand', id);
    return { ...brand };
  }

  // --- Cars ---

  createCar(dto: CreateCarDto): Car {
    this.getBrandById(dto.brandId);
    const model = dto.model.trim();
    if (model.length < 1) {
      throw new ValidationError('El modelo del vehículo no puede estar vacío.');
    }
    if (!Number.isInteger(dto.year) || dto.year < 1950 || dto.year > CURRENT_MAX_YEAR) {
      throw new ValidationError(`El año debe estar entre 1950 y ${CURRENT_MAX_YEAR}.`);
    }

    const car: Car = {
      id: this.#idGenerator(),
      brandId: dto.brandId,
      model,
      year: dto.year,
    };
    this.#cars.set(car.id, car);
    return { ...car };
  }

  listCars(filter?: { readonly brandId?: string }): readonly Car[] {
    const all = Array.from(this.#cars.values(), (c) => ({ ...c }));
    if (filter?.brandId) {
      return all.filter((c) => c.brandId === filter.brandId);
    }
    return all;
  }

  getCarById(id: string): Car {
    const car = this.#cars.get(id);
    if (!car) throw new NotFoundError('Car', id);
    return { ...car };
  }

  updateCar(id: string, dto: UpdateCarDto): Car {
    const existing = this.getCarById(id);

    const nextBrandId = dto.brandId ?? existing.brandId;
    if (dto.brandId !== undefined) {
      this.getBrandById(dto.brandId);
    }

    const nextModel = dto.model !== undefined ? dto.model.trim() : existing.model;
    if (nextModel.length < 1) {
      throw new ValidationError('El modelo del vehículo no puede estar vacío.');
    }

    const nextYear = dto.year ?? existing.year;
    if (!Number.isInteger(nextYear) || nextYear < 1950 || nextYear > CURRENT_MAX_YEAR) {
      throw new ValidationError(`El año debe estar entre 1950 y ${CURRENT_MAX_YEAR}.`);
    }

    const updated: Car = {
      id: existing.id,
      brandId: nextBrandId,
      model: nextModel,
      year: nextYear,
    };
    this.#cars.set(id, updated);
    return { ...updated };
  }

  deleteCar(id: string): void {
    if (!this.#cars.delete(id)) {
      throw new NotFoundError('Car', id);
    }
  }

  // Seeding idempotente (resetea y carga el catálogo inicial)
  seed(): { readonly brands: number; readonly cars: number } {
    this.#brands.clear();
    this.#cars.clear();

    const toyota = this.createBrand({ name: 'Toyota' });
    const honda = this.createBrand({ name: 'Honda' });
    const jeep = this.createBrand({ name: 'Jeep' });

    this.createCar({ brandId: toyota.id, model: 'Corolla', year: 2024 });
    this.createCar({ brandId: honda.id, model: 'Civic', year: 2025 });
    this.createCar({ brandId: jeep.id, model: 'Cherokee', year: 2023 });

    return { brands: this.#brands.size, cars: this.#cars.size };
  }
}
