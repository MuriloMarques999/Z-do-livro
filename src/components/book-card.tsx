'use client';

import Image from 'next/image';
import { useCart } from '@/context/cart-context';
import type { Book } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from './ui/badge';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { addItem } = useCart();

  return (
    <Card className="flex flex-col overflow-hidden h-full">
        <CardHeader className="p-0">
            <Link href={`/books/${book.id}`} className="block">
                <div className="relative aspect-[2/3] w-full">
                    <Image
                    src={book.coverImage}
                    alt={`Capa de ${book.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    data-ai-hint={book.imageHint}
                    />
                </div>
            </Link>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
            <Link href={`/books/${book.id}`} className="block">
                <CardTitle className="font-headline text-lg leading-tight hover:text-primary transition-colors">
                    {book.title}
                </CardTitle>
            </Link>
            <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <div className='flex flex-col'>
                <p className="font-bold text-lg">R${book.price.toFixed(2).replace('.',',')}</p>
                <Badge variant={book.condition === 'New' ? 'default' : 'secondary'} className='w-fit mt-1 bg-accent text-accent-foreground'>{book.condition === 'New' ? 'Novo' : 'Usado'}</Badge>
            </div>
            <Button size="icon" variant="outline" onClick={() => addItem(book)}>
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Adicionar ao carrinho</span>
            </Button>
        </CardFooter>
    </Card>
  );
}
