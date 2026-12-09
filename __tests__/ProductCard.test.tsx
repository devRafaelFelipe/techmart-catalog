import { render, screen } from '@testing-library/react';
import ProductCard from '@/components/ProductCard/ProductCard';
import type { Product } from '@/lib/types';

const product: Product = {
  id: 1,
  name: 'Notebook UltraBook Pro 15',
  brand: 'TechMart',
  category: 'Notebooks',
  price: 4599.9,
  stock: 12,
  rating: 4.7,
  image_url: 'https://picsum.photos/seed/nb1/400/300',
  description: 'Notebook leve e poderoso.',
  available: true,
  specs: {},
};

describe('ProductCard', () => {
  it('mostra nome, preço em reais e link para o detalhe', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: 'Notebook UltraBook Pro 15' })).toBeInTheDocument();
    expect(screen.getByText(/R\$\s?4\.599,90/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/products/1');
    expect(screen.getByText('12 em estoque')).toBeInTheDocument();
  });

  it('marca o produto como indisponível quando available é false', () => {
    render(<ProductCard product={{ ...product, available: false, stock: 0 }} />);

    expect(screen.getByText('Indisponível')).toBeInTheDocument();
  });
});
