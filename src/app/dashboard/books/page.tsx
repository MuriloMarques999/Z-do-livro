import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { books } from "@/lib/data";
import { BookOpen, Plus, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BooksPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">Livros</h1>
          <p className="text-muted-foreground">Gerencie o catálogo de livros</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Livro
        </Button>
      </div>

      {/* Barra de Busca */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar livros..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Grid de Livros */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((book) => (
          <Card key={book.id} className="overflow-hidden">
            <div className="relative aspect-[2/3] w-full">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>
            <CardContent className="p-4">
              <div className="space-y-2">
                <h3 className="font-medium text-foreground line-clamp-2">{book.title}</h3>
                <p className="text-sm text-muted-foreground">{book.author}</p>
                <div className="flex items-center justify-between">
                  <p className="font-bold text-foreground">R${book.price.toFixed(2).replace('.', ',')}</p>
                  <Badge variant={book.condition === 'New' ? 'default' : 'secondary'}>
                    {book.condition === 'New' ? 'Novo' : 'Usado'}
                  </Badge>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Ver
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}



