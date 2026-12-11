# TechMart Catalog — Avaliação Técnica

> Catálogo de produtos em Next.js 14 (App Router) com API REST própria, desenvolvido para o processo seletivo de Analista de Sistemas Pleno.

🔗 **Deploy:** https://techmart-catalog.vercel.app
📁 **Repositório:** https://github.com/devRafaelFelipe/techmart-catalog

---

## O que a aplicação faz

- **Listagem** (`/`) com todos os produtos em cards: imagem, marca, categoria, preço em reais, avaliação e situação do estoque.
- **Detalhe** (`/products/:id`) com descrição, estoque, avaliação e especificações técnicas.
- **API própria** com Route Handlers do Next.js:

| Método | URL | Resposta |
|---|---|---|
| GET | `/api/products` | `200 { products: [...] }` · aceita `?category=` e `?exclude=<id>` |
| GET | `/api/products/:id` | `200 { product }` · `404 { error }` se não existir · `400 { error }` se o id for inválido |

- **Loading:** skeleton com o mesmo formato dos cards e do detalhe, para a tela não "pular" quando os dados chegam.
- **Erros:** mensagem amigável para cada caso (servidor fora, sem conexão, produto inexistente), com botão **Tentar novamente** quando faz sentido.
- **Busca em tempo real** por nome, marca ou categoria, sem diferenciar maiúsculas nem acentos.
- **Filtros:** categoria, faixa de preço (aceita `3.000` ou `1.500,50`) e **só disponíveis**.
- **Ordenação:** relevância, menor preço, maior preço, melhor avaliação e nome.
- **Filtros na URL** (`/?q=mouse&category=Periféricos&sort=price-asc`): o link pode ser compartilhado, a página pode ser recarregada e o **Voltar ao catálogo** do detalhe devolve a mesma lista filtrada.
- **Produtos relacionados** no detalhe: até 4 itens da mesma categoria, buscados na API com `?category=&exclude=`.
- **Responsivo:** grade que se adapta do celular ao desktop.

### Como testar os estados de erro

| O que ver | URL |
|---|---|
| Falha da API (500) na listagem | `/?simulateError=true` |
| Produto inexistente (404) | `/products/999` |
| Id inválido (400) | `/products/abc` |

O parâmetro `simulateError` existe só para demonstração: a API responde 500 de propósito para mostrar o tratamento de erro.

---

## Tecnologias

- [Next.js 14](https://nextjs.org/) (App Router), atualizado para 14.2.35 com correções de segurança
- React 18 + TypeScript
- CSS Modules co-locados por componente
- `next/image` para as imagens (otimização e lazy loading)
- Jest + React Testing Library

---

## Rodando localmente

Pré-requisitos: Node.js 18.17+ e npm 9+.

```bash
git clone https://github.com/devRafaelFelipe/techmart-catalog.git
cd techmart-catalog
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build && npm run start` | Build de produção (o mesmo que a Vercel roda) |
| `npm test` | Testes (Jest + React Testing Library) |
| `npm run lint` | ESLint |

---

## Deploy na Vercel

1. Suba o código para um repositório público no GitHub.
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. Mantenha as configurações padrão (a Vercel detecta o Next.js) e clique em **Deploy**.

Não há variáveis de ambiente. O `products.json` é importado com `import`, não com `fs`, então funciona no ambiente serverless da Vercel. As imagens vêm do `picsum.photos`, liberado em `images.remotePatterns` no `next.config.mjs`.

---

## Estrutura

```
app/
  layout.tsx                 Layout raiz (header, footer)
  page.tsx                   Listagem: busca, filtros, loading, erro
  products/[id]/page.tsx     Detalhe: loading, 404, erro com retry
  api/products/route.js      GET /api/products
  api/products/[id]/route.js GET /api/products/:id
components/
  ProductCard/               Card da listagem
  ProductDetail/             Detalhe completo e especificações
  ProductFilters/            Busca, filtros e ordenação
  RelatedProducts/           Produtos da mesma categoria no detalhe
  Skeleton/                  Placeholders de carregamento
  StatusMessage/             Mensagens de erro e de lista vazia
hooks/
  useFetch.ts                Loading, erro, retry e cancelamento de requisições
  useProducts.ts             useProducts() e useProduct(id)
lib/
  api.ts                     Cliente da API: fetch, timeout e mensagens amigáveis
  filterProducts.ts          Busca, filtros, ordenação e conversão filtros ⇄ URL (funções puras, testadas)
  catalogQuery.ts            Lembra os filtros da listagem para o "Voltar ao catálogo"
  format.ts                  Preço em R$, avaliação, rótulos das especificações
  types.ts                   Tipo Product
__tests__/                   Testes da API, do filtro e do ProductCard
data/products.json           Dados mock fornecidos
```

Cada camada tem uma responsabilidade: a **página** decide o que mostrar, o **hook** cuida do estado da requisição, o **cliente da API** cuida da comunicação e dos erros, e os **componentes** só desenham. Isso deixa as páginas curtas e facilita trocar a fonte de dados no futuro.

---

## Decisões técnicas

- **Fetch no cliente (`useEffect` dentro de hooks).** O case pede loading state e consumo da API via `fetch` com `async/await`. Buscar no cliente deixa esses estados explícitos e visíveis. Em produção, eu avaliaria Server Components chamando a fonte de dados direto, com `loading.tsx` e `error.tsx`, para ganhar SEO e tempo de carregamento.
- **Hook genérico `useFetch`.** Concentra loading, erro, "tentar novamente" e o cancelamento da requisição (`AbortController`) quando o usuário sai da página antes da resposta. As páginas não repetem essa lógica.
- **Erros traduzidos em um só lugar (`lib/api.ts`).** O status HTTP vira uma mensagem para o usuário. Há timeout de 10 segundos para a tela não ficar carregando para sempre se a conexão cair. Para 404 e 400 não aparece "Tentar novamente", porque tentar de novo não resolve.
- **Busca e filtros no cliente, estado na URL.** Com 10 produtos, filtrar no navegador é instantâneo. Os filtros ficam na URL (com `router.replace`, sem poluir o histórico), o que já prepara a migração para busca no servidor: num catálogo grande, os mesmos parâmetros iriam para a API (`/api/products?q=&category=&page=`), com debounce no campo.
- **Regras de filtro como funções puras.** `filterProducts`, `sortProducts` e a conversão filtros ⇄ URL não dependem do React: são testadas isoladamente e poderiam rodar no servidor sem mudança.
- **Relacionados como bloco secundário.** Se a busca dos relacionados falhar, o bloco simplesmente não aparece, para não esconder o produto principal atrás de uma mensagem de erro.
- **Next.js 14.2.3 → 14.2.35.** O starter usava uma versão com vulnerabilidades corrigidas depois, então atualizei dentro da mesma versão principal, sem mudar nenhuma API.

## Interpretações do enunciado

- O `products.json` vem no formato `{ "products": [...] }`. Já o exemplo do enunciado faz `Response.json({ products })` com o arquivo inteiro, o que geraria `{ products: { products: [...] } }`. Por isso as rotas extraem `data.products` antes de responder, mantendo o formato de resposta pedido.
- A rota de detalhe responde **400** para ids que não são números (ex.: `/api/products/abc`), além do **404** pedido, para diferenciar um endereço malformado de um produto que não existe.

## Uso de IA

Usei IA (Claude) no desenvolvimento como ferramenta de produtividade, do mesmo jeito que uso no dia a dia de trabalho: para escrever código mais rápido, não para substituir o entendimento do que está sendo construído.

**Minha base técnica e o que foi novo.** Eu já trabalhava com lógica de programação, HTML, CSS e JavaScript, consumo e documentação de APIs REST, Python e Git, da minha formação técnica em desenvolvimento de sistemas e da experiência profissional. **Com React eu só tinha tido contato pontual, numa documentação feita em Gatsby; Next.js e o desenvolvimento de uma aplicação React completa foram novos para mim neste desafio.** Usei a IA também como apoio de aprendizado: para cada parte gerada, busquei entender o conceito por trás, como componentes, hooks (`useState`, `useEffect`), rotas do App Router e Route Handlers. É essa base que me permitiu revisar o código, perceber o que estava errado e explicar as decisões.

**Como dividi o trabalho:**

| Ficou comigo | A IA acelerou |
|---|---|
| Ler o enunciado e os critérios de avaliação | Gerar o código em etapas pequenas, a partir das decisões tomadas |
| Estudar os conceitos de React e Next.js usados no projeto | Explicar esses conceitos durante o desenvolvimento |
| Decidir o escopo: quais diferenciais e melhorias entrar e quais deixar de fora | Sugerir alternativas de estrutura e de tratamento de erro |
| Revisar cada etapa e testar no navegador | Escrever os testes automatizados |
| Padronizar commits, publicar na Vercel e validar o deploy | Revisar o texto deste README |

**Problemas encontrados na revisão e corrigidos:**

- O exemplo do enunciado retornaria `{ products: { products } }`, porque o JSON já vem com a chave `products`. As rotas foram ajustadas e a interpretação está documentada acima.
- O filtro de preço lia `3.000` como 3 reais, e não como três mil. Foi corrigido para aceitar o formato brasileiro, com teste cobrindo o caso.
- O subtítulo da listagem falava em "produtos disponíveis", mas a lista também mostra indisponíveis. O texto foi ajustado.

**Dados e privacidade.** Só os dados fictícios do próprio desafio passaram pela IA, como o enunciado recomenda para respeitar a LGPD.

## O que eu faria com mais tempo

- Paginação e busca no servidor, reaproveitando os parâmetros que a URL já usa.
- React Query ou SWR para cache, nova tentativa automática e revalidação.
- Testes de ponta a ponta com Playwright e testes dos estados de erro das páginas.
- Página de erro global (`app/error.tsx`) e monitoramento de erros em produção (ex.: Sentry).
