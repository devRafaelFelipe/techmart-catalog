// Card de produto usado na listagem. O card inteiro é um link para o detalhe.

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { formatPrice, formatRating, stockLabel } from '@/lib/format';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const unavailable = !product.available || product.stock <= 0;
  const lowStock = !unavailable && product.stock <= 5;

  const badgeClass = unavailable
    ? styles.badgeOut
    : lowStock
      ? styles.badgeLow
      : styles.badgeIn;

  return (
    <Link
      href={`/products/${product.id}`}
      className={`${styles.card} ${unavailable ? styles.unavailable : ''}`}
      aria-label={`${product.name}, ${formatPrice(product.price)}, ${stockLabel(product.available, product.stock)}`}
    >
      <div className={styles.imageWrap}>
        <Image
          className={styles.image}
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 300px"
        />
        <span className={`${styles.badge} ${badgeClass}`}>
          {stockLabel(product.available, product.stock)}
        </span>
      </div>

      <div className={styles.body}>
        <p className={styles.brand}>
          {product.brand} · {product.category}
        </p>
        <h2 className={styles.name}>{product.name}</h2>
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.rating} aria-label={`Avaliação ${formatRating(product.rating)} de 5`}>
            <span aria-hidden="true">★</span> {formatRating(product.rating)}
          </span>
        </div>
      </div>
    </Link>
  );
}
