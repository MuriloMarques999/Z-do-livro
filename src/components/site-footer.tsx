import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="inline-block font-bold font-headline text-lg">ZéDelivro</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ZéDelivro. Todos os direitos reservados.
          </p>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">
              Termos de Serviço
            </Link>
            <Link href="#" className="hover:text-foreground">
              Política de Privacidade
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
