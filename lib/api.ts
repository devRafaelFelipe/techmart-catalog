// Cliente da API do catálogo.
// Centraliza fetch, timeout e tradução de erros em mensagens amigáveis,
// para que as páginas só lidem com "dados" ou "erro".

import type { Product, ProductResponse, ProductsResponse } from './types';

const TIMEOUT_MS = 10_000;

/** Erro de API com o status HTTP (0 quando não houve resposta: rede ou timeout). */
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Converte o status HTTP em uma mensagem que faz sentido para o usuário. */
export function friendlyMessage(status: number): string {
  if (status === 0) return 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';
  if (status === 400) return 'O endereço deste produto é inválido.';
  if (status === 404) return 'Não encontramos nenhum produto neste endereço. Ele pode ter sido removido do catálogo.';
  if (status >= 500) return 'O servidor está com instabilidade no momento. Tente novamente em instantes.';
  return 'Algo deu errado ao carregar os dados. Tente novamente.';
}

async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  // Timeout próprio + cancelamento externo (ex.: componente desmontado).
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const response = await fetch(url, { signal: controller.signal, cache: 'no-store' });

    if (!response.ok) {
      throw new ApiError(friendlyMessage(response.status), response.status);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    // Cancelado de fora: repassa para quem chamou ignorar.
    if (signal?.aborted) throw error;
    // Falha de rede, timeout ou JSON inválido.
    throw new ApiError(friendlyMessage(0), 0);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function getProducts(signal?: AbortSignal, query = ''): Promise<Product[]> {
  const data = await request<ProductsResponse>(`/api/products${query}`, signal);
  return data.products;
}

export async function getProduct(id: string, signal?: AbortSignal): Promise<Product> {
  const data = await request<ProductResponse>(`/api/products/${encodeURIComponent(id)}`, signal);
  return data.product;
}
