// GET /api/products/:id
// Retorna um único produto pelo id.
//   200 → { product }
//   400 → { error } quando o id não é um número inteiro positivo
//   404 → { error } quando o produto não existe

import data from '@/data/products.json';

export async function GET(request, { params }) {
  const id = Number(params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json({ error: 'ID de produto inválido' }, { status: 400 });
  }

  const product = data.products.find((item) => item.id === id);

  if (!product) {
    return Response.json({ error: 'Produto não encontrado' }, { status: 404 });
  }

  return Response.json({ product });
}
