// Tipos compartilhados entre componentes, hooks e cliente da API.

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  image_url: string;
  description: string;
  available: boolean;
  specs: Record<string, string>;
}

export interface ProductsResponse {
  products: Product[];
}

export interface ProductResponse {
  product: Product;
}
