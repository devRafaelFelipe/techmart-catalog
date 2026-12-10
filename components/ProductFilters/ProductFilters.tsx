'use client';

// Painel de busca, filtros e ordenação da listagem.
// Componente controlado: recebe o estado da página e avisa cada mudança por onChange.

import type { ProductFiltersState, SortOption } from '@/lib/filterProducts';
import { SORT_OPTIONS } from '@/lib/filterProducts';
import styles from './ProductFilters.module.css';

interface ProductFiltersProps {
  filters: ProductFiltersState;
  onChange: (changes: Partial<ProductFiltersState>) => void;
  onClear: () => void;
  showClear: boolean;
  categories: string[];
  resultCount: number;
}

export default function ProductFilters({
  filters,
  onChange,
  onClear,
  showClear,
  categories,
  resultCount,
}: ProductFiltersProps) {
  return (
    <section className={styles.panel} aria-label="Busca e filtros">
      <div className={styles.row}>
        <label className={`${styles.field} ${styles.search}`}>
          <span className={styles.label}>Buscar</span>
          <input
            id="product-search"
            type="search"
            className={styles.input}
            placeholder="Nome, marca ou categoria"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Categoria</span>
          <select
            id="product-category"
            className={styles.input}
            value={filters.category}
            onChange={(e) => onChange({ category: e.target.value })}
          >
            <option value="">Todas</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Ordenar por</span>
          <select
            id="product-sort"
            className={styles.input}
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortOption })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.row}>
        <fieldset className={styles.price}>
          <legend className={styles.label}>Preço (R$)</legend>
          <div className={styles.priceInputs}>
            <input
              id="price-min"
              type="text"
              inputMode="decimal"
              className={styles.input}
              placeholder="Mínimo"
              aria-label="Preço mínimo"
              value={filters.minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
            />
            <span aria-hidden="true">–</span>
            <input
              id="price-max"
              type="text"
              inputMode="decimal"
              className={styles.input}
              placeholder="Máximo"
              aria-label="Preço máximo"
              value={filters.maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
            />
          </div>
        </fieldset>

        <label className={styles.toggle}>
          <input
            id="only-available"
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(e) => onChange({ onlyAvailable: e.target.checked })}
          />
          <span>Só disponíveis</span>
        </label>

        <div className={styles.summary}>
          <p className={styles.count} aria-live="polite">
            {resultCount === 1 ? '1 produto' : `${resultCount} produtos`}
          </p>
          {showClear && (
            <button type="button" className={styles.clear} onClick={onClear}>
              Limpar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
