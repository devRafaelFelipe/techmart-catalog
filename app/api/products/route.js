// GET /api/products
// Retorna a lista de produtos do catálogo.
//
// Parâmetros opcionais:
//   ?category=Monitores   → só produtos da categoria (usado em "produtos relacionados")
//   ?exclude=3            → remove um produto pelo id
//   ?simulateError=true   → responde 500, para demonstrar o tratamento de erro
//
// O products.json fornecido já vem no formato { "products": [...] },
// então extraímos o array antes de responder.

import data from '@/data/products.json';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  if (searchParams.get('simulateError') === 'true') {
    return Response.json(
      { error: 'Erro interno simulado no servidor' },
      { status: 500 },
    );
  }

  let products = data.products;

  const category = searchParams.get('category');
  if (category) {
    products = products.filter((product) => product.category === category);
  }

  const exclude = Number(searchParams.get('exclude'));
  if (Number.isInteger(exclude) && exclude > 0) {
    products = products.filter((product) => product.id !== exclude);
  }

  return Response.json({ products });
}
