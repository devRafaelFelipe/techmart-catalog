'use client';

// "Produtos relacionados": até 4 itens da mesma categoria, sem o produto atual.
// Usa GET /api/products?category=…&exclude=… (filtro feito na API).
// É um bloco secundário: se a API falhar, ele simplesmente não aparece,
// para não esconder o produto principal atrás de uma mensagem de erro.

import ProductCard from '@/components/ProductCard/ProductCard';
import { ProductCardSkeleton } from '@/components/Skeleton/Skeleton';
import { useProducts } from '@/hooks/useProducts';
import type { Product } from '@/lib/types';
import styles from './RelatedProducts.module.css';

const LIMIT = 4;

export default function RelatedProducts({ product }: { product: Product }) {
  const query = `?category=${encodeURIComponent(product.category)}&exclude=${product.id}`;
  const { data, loading, error } = useProducts(query);

  if (error) return null;
  if (!loading && (!data || data.length === 0)) return null;

  const items = (data ?? []).slice(0, LIMIT);

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <h2 id="related-title" className={styles.title}>
        Mais em {product.category}
      </h2>
      <ul className={styles.grid}>
        {loading
          ? Array.from({ length: 2 }, (_, i) => (
              <li key={i}>
                <ProductCardSkeleton />
              </li>
            ))
          : items.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
      </ul>
    </section>
  );
}
