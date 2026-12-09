'use client';

// Busca por nome, marca ou categoria e filtro por categoria, em tempo real.
// Componente controlado: o estado fica na página, que filtra a lista.

import styles from './ProductFilters.module.css';

interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
  resultCount: number;
}

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  resultCount,
}: ProductFiltersProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <label className={styles.field}>
          <span className={styles.label}>Buscar</span>
          <input
            id="product-search"
            type="search"
            className={styles.input}
            placeholder="Nome, marca ou categoria"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Categoria</span>
          <select
            id="product-category"
            className={styles.input}
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.count} aria-live="polite">
        {resultCount === 1 ? '1 produto' : `${resultCount} produtos`}
      </p>
    </div>
  );
}
