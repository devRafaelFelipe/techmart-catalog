// Filtro puro (sem React) para a busca da listagem — fácil de testar.
// A busca procura o termo no nome, na marca e na categoria.

import type { Product } from './types';

/** Remove acentos e caixa: "Periféricos" → "perifericos". */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProducts(products: Product[], search: string, category: string): Product[] {
  const term = normalize(search);

  return products.filter((product) => {
    const matchesCategory = !category || product.category === category;
    const matchesSearch =
      !term ||
      normalize(product.name).includes(term) ||
      normalize(product.brand).includes(term) ||
      normalize(product.category).includes(term);
    return matchesCategory && matchesSearch;
  });
}

export function getCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.category))).sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );
}
