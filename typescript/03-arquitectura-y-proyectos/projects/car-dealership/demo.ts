/**
 * Demo CLI ejecutable del proyecto Car Dealership.
 */

import { CarDealershipService } from './service.ts';

const service = new CarDealershipService();
const summary = service.seed();
console.log('Seed ejecutado:', summary);
console.log('Marcas:', service.listBrands().map((b) => b.name));
console.log('Autos:', service.listCars());
