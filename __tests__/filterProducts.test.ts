import {
  EMPTY_FILTERS,
  filterProducts,
  filtersFromParams,
  filtersToQuery,
  getCategories,
  parsePrice,
  sortProducts,
} from '@/lib/filterProducts';
import data from '@/data/products.json';
import type { Product } from '@/lib/types';

const products = data.products as unknown as Product[];

describe('filterProducts', () => {
  it('sem filtros, retorna todos os produtos', () => {
    expect(filterProducts(products, EMPTY_FILTERS)).toHaveLength(products.length);
  });

  it('busca por nome sem diferenciar maiúsculas nem acentos', () => {
    const result = filterProducts(products, { search: 'MECANICO' });
    expect(result.map((p) => p.name)).toEqual(['Teclado Mecânico RGB TactPro']);
  });

  it('busca também pela categoria', () => {
    const result = filterProducts(products, { search: 'perifericos' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === 'Periféricos')).toBe(true);
  });

  it('"só disponíveis" remove produtos sem estoque', () => {
    const result = filterProducts(products, { onlyAvailable: true });
    expect(result.length).toBeLessThan(products.length);
    expect(result.every((p) => p.available && p.stock > 0)).toBe(true);
  });

  it('filtra por faixa de preço, aceitando vírgula como decimal', () => {
    const result = filterProducts(products, { minPrice: '300', maxPrice: '2.500,00' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.price >= 300 && p.price <= 2500)).toBe(true);
  });

  it('lista as categorias sem repetir, em ordem alfabética', () => {
    expect(getCategories(products)).toEqual(['Monitores', 'Notebooks', 'Periféricos', 'Smartphones']);
  });
});

describe('sortProducts', () => {
  it('ordena por menor preço sem alterar o array original', () => {
    const sorted = sortProducts(products, 'price-asc');
    const prices = sorted.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(products[0].id).toBe(1);
  });

  it('ordena por melhor avaliação', () => {
    const ratings = sortProducts(products, 'rating').map((p) => p.rating);
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a));
  });
});

describe('filtros na URL', () => {
  it('converte para a URL e de volta sem perder nada', () => {
    const filters = { ...EMPTY_FILTERS, search: 'mouse', category: 'Periféricos', onlyAvailable: true, sort: 'price-asc' as const };
    const query = filtersToQuery(filters);
    expect(filtersFromParams(new URLSearchParams(query))).toEqual(filters);
  });

  it('ignora uma ordenação desconhecida na URL', () => {
    expect(filtersFromParams(new URLSearchParams('?sort=hack')).sort).toBe('relevance');
  });

  it('sem filtros, não gera parâmetros', () => {
    expect(filtersToQuery(EMPTY_FILTERS)).toBe('');
  });
});

describe('parsePrice', () => {
  it.each([
    ['1500', 1500],
    ['1.500,50', 1500.5],
    ['99.9', 99.9],
    ['3.000', 3000],
    ['R$ 250', 250],
    ['', null],
    ['abc', null],
    ['-10', null],
  ])('"%s" → %s', (input, expected) => {
    expect(parsePrice(input)).toBe(expected);
  });
});
