// Regras de busca, filtro e ordenação da listagem.
// Funções puras (sem React): fáceis de testar e de levar para o servidor no futuro.

import type { Product } from './types';

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'name';

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'rating', label: 'Melhor avaliação' },
  { value: 'name', label: 'Nome (A–Z)' },
];

export interface ProductFiltersState {
  search: string;
  category: string;
  onlyAvailable: boolean;
  minPrice: string; // texto do campo; vazio = sem limite
  maxPrice: string;
  sort: SortOption;
}

export const EMPTY_FILTERS: ProductFiltersState = {
  search: '',
  category: '',
  onlyAvailable: false,
  minPrice: '',
  maxPrice: '',
  sort: 'relevance',
};

/** Remove acentos e caixa: "Periféricos" → "perifericos". */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Aceita o jeito brasileiro e o internacional:
 * "1.500,50" → 1500.5 · "3.000" → 3000 · "99.9" → 99.9 · vazio ou inválido → null.
 */
export function parsePrice(value: string): number | null {
  const clean = value.trim().replace(/^R\$\s*/i, '');
  if (!clean) return null;
  let normalized = clean;
  if (clean.includes(',')) {
    normalized = clean.replace(/\./g, '').replace(',', '.'); // 1.500,50
  } else if (/^\d{1,3}(\.\d{3})+$/.test(clean)) {
    normalized = clean.replace(/\./g, ''); // 3.000 (ponto como milhar)
  }
  const number = Number(normalized);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function isAvailable(product: Product): boolean {
  return product.available && product.stock > 0;
}

/** Aplica busca (nome, marca ou categoria), categoria, disponibilidade e faixa de preço. */
export function filterProducts(products: Product[], filters: Partial<ProductFiltersState>): Product[] {
  const term = normalize(filters.search ?? '');
  const category = filters.category ?? '';
  const min = parsePrice(filters.minPrice ?? '');
  const max = parsePrice(filters.maxPrice ?? '');

  return products.filter((product) => {
    if (category && product.category !== category) return false;
    if (filters.onlyAvailable && !isAvailable(product)) return false;
    if (min !== null && product.price < min) return false;
    if (max !== null && product.price > max) return false;
    if (!term) return true;
    return (
      normalize(product.name).includes(term) ||
      normalize(product.brand).includes(term) ||
      normalize(product.category).includes(term)
    );
  });
}

/** Ordena sem alterar o array original. "relevance" mantém a ordem da API. */
export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const list = [...products];
  switch (sort) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating);
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    default:
      return list;
  }
}

export function getCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.category))).sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );
}

export function hasActiveFilters(filters: ProductFiltersState): boolean {
  return (
    filters.search !== '' ||
    filters.category !== '' ||
    filters.onlyAvailable ||
    filters.minPrice !== '' ||
    filters.maxPrice !== '' ||
    filters.sort !== 'relevance'
  );
}

// ── Filtros ⇄ URL ──────────────────────────────────────────────────────────
// Os filtros ficam na URL (?q=mouse&category=Periféricos&sort=price-asc),
// para o link poder ser compartilhado e sobreviver a recarregar a página.

const SORT_VALUES = SORT_OPTIONS.map((o) => o.value);

export function filtersFromParams(params: URLSearchParams): ProductFiltersState {
  const sort = params.get('sort') as SortOption | null;
  return {
    search: params.get('q') ?? '',
    category: params.get('category') ?? '',
    onlyAvailable: params.get('available') === 'true',
    minPrice: params.get('min') ?? '',
    maxPrice: params.get('max') ?? '',
    sort: sort && SORT_VALUES.includes(sort) ? sort : 'relevance',
  };
}

export function filtersToQuery(filters: ProductFiltersState): string {
  const params = new URLSearchParams();
  if (filters.search) params.set('q', filters.search);
  if (filters.category) params.set('category', filters.category);
  if (filters.onlyAvailable) params.set('available', 'true');
  if (filters.minPrice) params.set('min', filters.minPrice);
  if (filters.maxPrice) params.set('max', filters.maxPrice);
  if (filters.sort !== 'relevance') params.set('sort', filters.sort);
  const query = params.toString();
  return query ? `?${query}` : '';
}
