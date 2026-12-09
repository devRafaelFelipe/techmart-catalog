import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'TechMart Catalog',
  description: 'Catálogo de produtos TechMart — Avaliação Técnica',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="header-logo">
              TechMart
            </Link>
            <nav aria-label="Principal">
              <Link href="/">Catálogo</Link>
            </nav>
          </div>
        </header>

        <main className="main-content">{children}</main>

        <footer className="site-footer">
          <p>TechMart © 2026 — Avaliação Técnica</p>
        </footer>
      </body>
    </html>
  );
}
