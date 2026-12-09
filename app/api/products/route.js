// GET /api/products
// Retorna a lista completa de produtos do catálogo.
//
// O products.json fornecido já vem no formato { "products": [...] },
// então extraímos o array antes de responder.

import data from '@/data/products.json';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // Permite simular uma falha da API para demonstrar o tratamento de erro
  // no frontend: /api/products?simulateError=true
  if (searchParams.get('simulateError') === 'true') {
    return Response.json(
      { error: 'Erro interno simulado no servidor' },
      { status: 500 },
    );
  }

  return Response.json({ products: data.products });
}
