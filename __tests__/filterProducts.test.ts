import { filterProducts, getCategories } from '@/lib/filterProducts';
import data from '@/data/products.json';
import type { Product } from '@/lib/types';

const products = data.products as unknown as Product[];

describe('filterProducts', () => {
  it('sem filtros, retorna todos os produtos', () => {
    expect(filterProducts(products, '', '')).toHaveLength(products.length);
  });

  it('busca por nome sem diferenciar maiúsculas nem acentos', () => {
    const result = filterProducts(products, 'MECANICO', '');
    expect(result.map((p) => p.name)).toEqual(['Teclado Mecânico RGB TactPro']);
  });

  it('busca também pela categoria', () => {
    const result = filterProducts(products, 'perifericos', '');
    expect(result.every((p) => p.category === 'Periféricos')).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it('combina busca e categoria', () => {
    const result = filterProducts(products, 'pro', 'Monitores');
    expect(result.every((p) => p.category === 'Monitores')).toBe(true);
  });

  it('lista as categorias sem repetir, em ordem alfabética', () => {
    expect(getCategories(products)).toEqual(['Monitores', 'Notebooks', 'Periféricos', 'Smartphones']);
  });
});
