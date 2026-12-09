'use client';

import { getProduct, getProducts } from '@/lib/api';
import type { Product } from '@/lib/types';
import { useFetch } from './useFetch';

/** Lista de produtos. `query` repassa parâmetros à API (ex.: "?simulateError=true"). */
export function useProducts(query = '') {
  return useFetch<Product[]>((signal) => getProducts(signal, query), [query]);
}

/** Um produto pelo id da URL. */
export function useProduct(id: string) {
  return useFetch<Product>((signal) => getProduct(id, signal), [id]);
}
