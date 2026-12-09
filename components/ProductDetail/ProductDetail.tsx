// Detalhe completo de um produto: imagem, preço, estoque, descrição e especificações.

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { formatPrice, formatRating, formatSpecLabel, stockLabel } from '@/lib/format';
import styles from './ProductDetail.module.css';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const unavailable = !product.available || product.stock <= 0;
  const specs = Object.entries(product.specs ?? {});

  return (
    <article className={styles.container}>
      <div className={styles.imageWrap}>
        <Image
          className={styles.image}
          src={product.image_url}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 50vw"
        />
      </div>

      <div className={styles.info}>
        <p className={styles.brand}>
          {product.brand} · {product.category}
        </p>
        <h1 className={styles.name}>{product.name}</h1>

        <p className={styles.rating} aria-label={`Avaliação ${formatRating(product.rating)} de 5`}>
          <span aria-hidden="true">★</span> {formatRating(product.rating)}
          <span className={styles.ratingMax}> / 5</span>
        </p>

        <p className={styles.price}>{formatPrice(product.price)}</p>

        <p className={`${styles.stock} ${unavailable ? styles.stockOut : styles.stockIn}`}>
          {stockLabel(product.available, product.stock)}
        </p>

        <p className={styles.description}>{product.description}</p>

        {specs.length > 0 && (
          <section aria-labelledby="specs-title">
            <h2 id="specs-title" className={styles.specsTitle}>
              Especificações técnicas
            </h2>
            <dl className={styles.specs}>
              {specs.map(([key, value]) => (
                <div key={key} className={styles.specRow}>
                  <dt>{formatSpecLabel(key)}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </article>
  );
}
