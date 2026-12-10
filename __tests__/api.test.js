/**
 * @jest-environment node
 */
// Testa as Route Handlers diretamente, sem subir o servidor.
import { GET as getAll } from '@/app/api/products/route';
import { GET as getOne } from '@/app/api/products/[id]/route';

const req = (url) => new Request(`http://localhost${url}`);

describe('API de produtos', () => {
  it('GET /api/products retorna a lista', async () => {
    const res = await getAll(req('/api/products'));
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.products).toHaveLength(10);
  });

  it('GET /api/products?category= filtra pela categoria e exclui um id', async () => {
    const res = await getAll(req('/api/products?category=Perif%C3%A9ricos&exclude=7'));
    const { products } = await res.json();
    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => p.category === 'Periféricos' && p.id !== 7)).toBe(true);
  });

  it('GET /api/products?simulateError=true retorna 500', async () => {
    const res = await getAll(req('/api/products?simulateError=true'));
    expect(res.status).toBe(500);
  });

  it('GET /api/products/:id retorna o produto', async () => {
    const res = await getOne(req('/api/products/3'), { params: { id: '3' } });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.product.id).toBe(3);
  });

  it('GET /api/products/:id retorna 404 para id inexistente', async () => {
    const res = await getOne(req('/api/products/999'), { params: { id: '999' } });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Produto não encontrado' });
  });

  it('GET /api/products/:id retorna 400 para id inválido', async () => {
    const res = await getOne(req('/api/products/abc'), { params: { id: 'abc' } });
    expect(res.status).toBe(400);
  });
});
