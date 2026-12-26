/**
 * Demo CLI ejecutable offline del proyecto Pokédex.
 */

import { MockPokedexAdapter } from './adapter.ts';
import { PokedexService } from './service.ts';

const adapter = new MockPokedexAdapter();
const pokedex = new PokedexService(adapter);

const page1 = await pokedex.fetchPage({ limit: 4, offset: 0 });
console.log('Página 1:', page1);
console.log('Búsqueda por nombre ("charmander"):', pokedex.findByTerm('Charmander'));
console.log('Búsqueda por número (1):', pokedex.findByTerm(1));
