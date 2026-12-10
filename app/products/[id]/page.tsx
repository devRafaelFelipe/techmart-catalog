'use client';

// Página de detalhe do produto.
// Lê o id da URL, busca GET /api/products/:id, mostra skeleton enquanto carrega
// e diferencia "produto não encontrado" (404) de falha do servidor/rede.
// Abaixo do produto, mostra itens relacionados da mesma categoria.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductDetail from '@/components/ProductDetail/ProductDetail';
import RelatedProducts from '@/components/RelatedProducts/RelatedProducts';
import { ProductDetailSkeleton } from '@/components/Skeleton/Skeleton';
import StatusMessage from '@/components/StatusMessage/StatusMessage';
import { useProduct } from '@/hooks/useProducts';
import { readCatalogQuery } from '@/lib/catalogQuery';
import styles from './page.module.css';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { data: product, loading, error, retry } = useProduct(params.id);

  // "Voltar ao catálogo" devolve a listagem com os mesmos filtros de antes.
  const [catalogHref, setCatalogHref] = useState('/');
  useEffect(() => setCatalogHref(`/${readCatalogQuery()}`), []);

  // 400/404 são definitivos: tentar de novo não resolve, então não há botão.
  const notFound = error && (error.status === 404 || error.status === 400);

  return (
    <div className={styles.container}>
      <Link href={catalogHref} className={styles.backLink}>
        ← Voltar ao catálogo
      </Link>

      {loading && <ProductDetailSkeleton />}

      {!loading && error && (
        <StatusMessage
          variant="error"
          title={notFound ? 'Produto não encontrado' : 'Não foi possível carregar o produto'}
          message={error.message}
          onRetry={notFound ? undefined : retry}
        >
          {notFound && (
            <Link href="/" className={styles.homeButton}>
              Ver todos os produtos
            </Link>
          )}
        </StatusMessage>
      )}

      {!loading && !error && product && (
        <>
          <ProductDetail product={product} />
          <RelatedProducts key={product.id} product={product} />
        </>
      )}
    </div>
  );
}
