'use client';

import Link from 'next/link';
import { BookOpen, LogIn, Menu, Search, ShoppingCart, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CartSheet } from '@/components/cart-sheet';
import { useCart } from '@/context/cart-context';
import { Badge } from './ui/badge';

export function SiteHeader() {
  const { totalItems } = useCart();

  return (
    <>
      {/* Barra superior escura */}
      <div className="bg-black text-white py-2">
        <div className="container flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <BookOpen className="h-4 w-4" />
            <span>ZéDelivro</span>
          </div>
          <div className="flex items-center space-x-4">
            <UserPlus className="h-4 w-4" />
            <span>Painel</span>
          </div>
        </div>
      </div>
      
      {/* Cabeçalho principal */}
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="inline-block font-bold font-headline text-lg">ZéDelivro</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <div className="hidden md:flex items-center relative w-full max-w-sm">
                <Input type="search" placeholder="Buscar livros..." className="pl-10" />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className='relative'>
                  <ShoppingCart />
                  {totalItems > 0 && (
                     <Badge variant="destructive" className="absolute -right-2 -top-2 h-6 w-6 rounded-full flex items-center justify-center text-xs">{totalItems}</Badge>
                  )}
                  <span className="sr-only">Abrir Carrinho</span>
                </Button>
              </SheetTrigger>
              <CartSheet />
            </Sheet>

            <div className="hidden md:flex items-center space-x-2">
                <Button variant="ghost" asChild>
                    <Link href="/login">
                        <LogIn className="mr-2" />
                        Entrar
                    </Link>
                </Button>
                <Button asChild>
                    <Link href="/dashboard">
                        <UserPlus className="mr-2" />
                        Painel
                    </Link>
                </Button>
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu />
                  <span className="sr-only">Alternar Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-4 pt-8">
                  <Link href="/login" className="text-lg">Entrar</Link>
                  <Link href="/dashboard" className="text-lg">Painel</Link>
                </div>
              </SheetContent>
            </Sheet>

          </nav>
        </div>
      </div>
    </header>
    </>
  );
}
