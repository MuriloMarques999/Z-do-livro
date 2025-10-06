'use client';

import { useState } from 'react';
import { BookCard } from '@/components/book-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { books } from '@/lib/data';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import type { Book } from '@/lib/types';
import { Label } from '@/components/ui/label';

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 50]);

  const categories = ['all', ...Array.from(new Set(books.map(book => book.category)))];

  const filteredBooks = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || book.category === category;
    const matchesPrice = book.price >= priceRange[0] && book.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <>
      <section className="w-full py-20 md:py-24 bg-secondary/30">
        <div className="container text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Encontre seu próximo livro favorito.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubra um mundo de histórias, de clássicos atemporais a obras-primas modernas. A ZéDelivro entrega na sua porta.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary/20">
        <div className="container">
          <div className="grid md:grid-cols-5 gap-8">
            <aside className="md:col-span-1 space-y-8 bg-white p-6 rounded-lg">
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">Buscar</h3>
                <div className="relative">
                  <Input
                    type="search"
                    placeholder="Título, autor..."
                    className="h-11 text-base pl-10"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>
              
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-foreground">Filtros</h3>
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold">Gênero</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="w-full h-11 text-base">
                        <SelectValue placeholder="Selecione uma categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat} className="capitalize">
                            {cat === 'all' ? 'Todos os Gêneros' : cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-base font-semibold">Preço</Label>
                     <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>R${priceRange[0]}</span>
                        <span>R${priceRange[1]}</span>
                    </div>
                    <Slider
                      min={0}
                      max={50}
                      step={1}
                      value={priceRange}
                      onValueChange={(value: number[]) => setPriceRange(value)}
                    />
                  </div>
                </div>
              </div>
            </aside>

            <main className="md:col-span-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8 capitalize text-foreground">
                {category === 'all' ? 'Todos os Livros' : `Livros de ${category}`}
              </h2>
              {filteredBooks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                  {filteredBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-xl text-muted-foreground">Nenhum livro encontrado com os filtros selecionados.</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
}
