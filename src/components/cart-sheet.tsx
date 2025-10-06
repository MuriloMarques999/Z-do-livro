'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { Separator } from './ui/separator';
import { Trash2 } from 'lucide-react';

export function CartSheet() {
  const { state, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Carrinho ({totalItems})</SheetTitle>
      </SheetHeader>
      <Separator />
      {state.items.length > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-6 px-6 py-4">
              {state.items.map(item => (
                <div key={item.book.id} className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="relative h-24 w-16 overflow-hidden rounded">
                      <Image
                        src={item.book.coverImage}
                        alt={item.book.title}
                        fill
                        className="object-cover"
                        data-ai-hint={item.book.imageHint}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base">{item.book.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.book.author}</p>
                      <p className="text-sm font-medium mt-1">
                        R${item.book.price.toFixed(2).replace('.',',')}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e => updateQuantity(item.book.id, parseInt(e.target.value))}
                      className="h-8 w-16 text-center"
                    />
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.book.id)}>
                        <Trash2 size={16} />
                        <span className="sr-only">Remover item</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="px-6 py-4">
            <div className="w-full space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>R${totalPrice.toFixed(2).replace('.',',')}</span>
              </div>
              <SheetClose asChild>
                <Button className="w-full" asChild>
                  <Link href="/checkout">Finalizar Compra</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">Seu carrinho está vazio.</p>
          <SheetClose asChild>
            <Button variant="outline" asChild>
                <Link href="/">Continuar Comprando</Link>
            </Button>
          </SheetClose>
        </div>
      )}
    </SheetContent>
  );
}
