// Placeholders exibidos enquanto os dados carregam (skeleton loading).
// Mantêm o mesmo formato do conteúdo final, para a tela não "pular".

import styles from './Skeleton.module.css';

export function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.block} ${styles.image}`} />
      <div className={styles.body}>
        <div className={`${styles.block} ${styles.lineShort}`} />
        <div className={`${styles.block} ${styles.line}`} />
        <div className={`${styles.block} ${styles.lineMedium}`} />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={styles.grid} role="status" aria-live="polite">
      <span className={styles.srOnly}>Carregando produtos…</span>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className={styles.detail} role="status" aria-live="polite">
      <span className={styles.srOnly}>Carregando produto…</span>
      <div className={`${styles.block} ${styles.detailImage}`} aria-hidden="true" />
      <div className={styles.body} aria-hidden="true">
        <div className={`${styles.block} ${styles.lineShort}`} />
        <div className={`${styles.block} ${styles.title}`} />
        <div className={`${styles.block} ${styles.price}`} />
        <div className={`${styles.block} ${styles.line}`} />
        <div className={`${styles.block} ${styles.line}`} />
        <div className={`${styles.block} ${styles.lineMedium}`} />
      </div>
    </div>
  );
}
