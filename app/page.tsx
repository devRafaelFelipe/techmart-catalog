'use client';

// Página de listagem de produtos.
// Busca GET /api/products no cliente (useEffect via hook), mostra skeleton
// enquanto carrega, mensagem amigável com "Tentar novamente" se a API falhar,
// e oferece busca, filtros (categoria, preço, disponibilidade) e ordenação.
//
// Os filtros ficam na URL: dá para compartilhar o link, recarregar a página
// e voltar do detalhe sem perder a lista.
//
// Para ver o estado de erro: abra /?simulateError=true

import { Suspense, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard/ProductCard';
import ProductFilters from '@/components/ProductFilters/ProductFilters';
import { ProductGridSkeleton } from '@/components/Skeleton/Skeleton';
import StatusMessage from '@/components/StatusMessage/StatusMessage';
import { useProducts } from '@/hooks/useProducts';
import { saveCatalogQuery } from '@/lib/catalogQuery';
import {
  EMPTY_FILTERS,
  filterProducts,
  filtersFromParams,
  filtersToQuery,
  getCategories,
  hasActiveFilters,
  sortProducts,
  type ProductFiltersState,
} from '@/lib/filterProducts';
import styles from './page.module.css';

function Catalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const simulateError = searchParams.get('simulateError') === 'true';
  const { data: products, loading, error, retry } = useProducts(simulateError ? '?simulateError=true' : '');

  // O estado inicial vem da URL; depois, cada mudança é escrita de volta nela.
  const [filters, setFilters] = useState<ProductFiltersState>(() => filtersFromParams(searchParams));

  useEffect(() => {
    if (simulateError) return;
    const query = filtersToQuery(filters);
    router.replace(`${pathname}${query}`, { scroll: false });
    saveCatalogQuery(query);
  }, [filters, pathname, router, simulateError]);

  const updateFilters = (changes: Partial<ProductFiltersState>) =>
    setFilters((current) => ({ ...current, ...changes }));
  const clearFilters = () => setFilters(EMPTY_FILTERS);

  const categories = useMemo(() => getCategories(products ?? []), [products]);
  const visible = useMemo(
    () => sortProducts(filterProducts(products ?? [], filters), filters.sort),
    [products, filters],
  );

  if (loading) return <ProductGridSkeleton />;

  if (error) {
    return (
      <StatusMessage
        variant="error"
        title="Não foi possível carregar o catálogo"
        message={error.message}
        onRetry={retry}
      />
    );
  }

  return (
    <>
      <ProductFilters
        filters={filters}
        onChange={updateFilters}
        onClear={clearFilters}
        showClear={hasActiveFilters(filters)}
        categories={categories}
        resultCount={visible.length}
      />

      {visible.length === 0 ? (
        <StatusMessage
          variant="empty"
          title="Nenhum produto encontrado"
          message="Tente outro termo, outra categoria ou ajuste a faixa de preço."
        >
          <button type="button" className={styles.clearButton} onClick={clearFilters}>
            Limpar filtros
          </button>
        </StatusMessage>
      ) : (
        <ul className={styles.grid}>
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function HomePage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Catálogo de Produtos</h1>
        <p className={styles.subtitle}>Produtos disponíveis no estoque da TechMart.</p>
      </header>

      {/* useSearchParams exige um limite de Suspense no App Router */}
      <Suspense fallback={<ProductGridSkeleton />}>
        <Catalog />
      </Suspense>
    </div>
  );
}
