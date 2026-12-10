// Guarda os filtros da última visita à listagem (ex.: "?q=mouse&sort=price-asc"),
// para o "Voltar ao catálogo" do detalhe devolver o usuário à mesma lista.
// sessionStorage pode estar bloqueado (aba anônima, por exemplo): por isso o try/catch.

const KEY = 'techmart:catalog-query';

export function saveCatalogQuery(query: string): void {
  try {
    sessionStorage.setItem(KEY, query);
  } catch {
    // sem armazenamento: o voltar leva ao catálogo sem filtros
  }
}

export function readCatalogQuery(): string {
  try {
    return sessionStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
}
