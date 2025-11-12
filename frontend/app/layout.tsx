import './globals.css';
import { ReactNode } from 'react';
import { Home, PlusCircle, ListChecks } from 'lucide-react';
import Link from 'next/link';

// Metadata da aplicação, usada pelo Next.js para SEO
export const metadata = {
  title: 'Purchases App',
  description: 'Frontend para gerenciar purchases',
};

// Componente RootLayout: define a estrutura base da aplicação
// Inclui Navbar, Conteúdo principal e Footer
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* Body principal com estilo global da aplicação */}
      <body className="bg-[#f5f7fa] text-[#1f2937] font-sans min-h-screen flex flex-col">
        
        {/* Navbar */}
        <header className="bg-[#2563eb] text-white shadow-md">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            
            {/* Logo clicável, leva para a página de compras */}
            <Link href="/purchases">
              <h1 className="text-2xl font-bold hover:text-[#93c5fd] transition-colors">
                Purchases App
              </h1>
            </Link>

            {/* Menu de navegação */}
            <nav className="flex items-center gap-6">
              {/* Link para lista de compras */}
              <Link
                href="/purchases"
                className="flex items-center gap-1 text-white hover:text-[#93c5fd] font-medium transition-colors"
              >
                <ListChecks size={18} /> Compras
              </Link>

              {/* Link para criar nova compra */}
              <Link
                href="/purchases/nova"
                className="flex items-center gap-1 bg-white text-[#2563eb] hover:bg-[#e0f2fe] font-semibold px-4 py-2 rounded-lg shadow-md transition-colors"
              >
                <PlusCircle size={18} /> Nova Compra
              </Link>
            </nav>
          </div>
        </header>

        {/* Conteúdo principal da página */}
        {/* {children} é onde cada página específica será renderizada */}
        <main className="flex-1 p-8 max-w-6xl mx-auto w-full">{children}</main>

        {/* Footer da aplicação */}
        {/* Mantém consistência visual com a paleta de cores */}
        <footer className="bg-[#1f2937] py-4 text-center text-[#d1d5db]">
          &copy; {new Date().getFullYear()} Purchases App. Todos os direitos reservados.
        </footer>
      </body>
    </html>
  );
}