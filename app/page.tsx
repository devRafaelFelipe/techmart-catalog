'use client';

// Página de listagem de produtos.
// Busca GET /api/products no cliente (useEffect via hook), mostra skeleton
// enquanto carrega, mensagem amigável com "Tentar novamente" se a API falhar,
// e permite buscar por nome/marca e filtrar por categoria em tempo real.
//
// Para ver o estado de erro: abra /?simulateError=true

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard/ProductCard';
import ProductFilters from '@/components/ProductFilters/ProductFilters';
import { ProductGridSkeleton } from '@/components/Skeleton/Skeleton';
import StatusMessage from '@/components/StatusMessage/StatusMessage';
import { useProducts } from '@/hooks/useProducts';
import { filterProducts, getCategories } from '@/lib/filterProducts';
import styles from './page.module.css';

function Catalog() {
  const searchParams = useSearchParams();
  const query = searchParams.get('simulateError') === 'true' ? '?simulateError=true' : '';

  const { data: products, loading, error, retry } = useProducts(query);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const categories = useMemo(() => getCategories(products ?? []), [products]);
  const visible = useMemo(
    () => filterProducts(products ?? [], search, category),
    [products, search, category],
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
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
        resultCount={visible.length}
      />

      {visible.length === 0 ? (
        <StatusMessage
          variant="empty"
          title="Nenhum produto encontrado"
          message="Tente buscar por outro nome ou escolha outra categoria."
        >
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => {
              setSearch('');
              setCategory('');
            }}
          >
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
