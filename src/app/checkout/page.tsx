'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, CreditCard, MapPin, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/context/cart-context';

export default function CheckoutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { state, totalPrice, clearCart } = useCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de checkout
    setTimeout(() => {
      toast({
        title: "Pedido realizado com sucesso!",
        description: "Seus livros serão entregues em breve!",
      });
      clearCart();
      router.push('/');
      setIsLoading(false);
    }, 2000);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="font-headline text-2xl font-bold text-foreground mb-2">Carrinho Vazio</h1>
          <p className="text-muted-foreground mb-4">Adicione alguns livros ao seu carrinho antes de finalizar a compra.</p>
          <Button asChild>
            <Link href="/">Continuar Comprando</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl">
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="inline-block font-bold font-headline text-2xl">ZéDelivro</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Formulário de Checkout */}
          <div>
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-foreground">Finalizar Compra</CardTitle>
                <CardDescription className="text-muted-foreground">Preencha seus dados para entrega</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Nome Completo</Label>
                    <Input 
                      id="name" 
                      type="text" 
                      placeholder="Seu nome completo" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="m@exemplo.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-foreground">Endereço</Label>
                    <Input 
                      id="address" 
                      type="text" 
                      placeholder="Rua, número, bairro" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-foreground">Cidade</Label>
                      <Input 
                        id="city" 
                        type="text" 
                        placeholder="Sua cidade" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode" className="text-foreground">CEP</Label>
                      <Input 
                        id="zipCode" 
                        type="text" 
                        placeholder="00000-000" 
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        required 
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Processando..." : "Finalizar Pedido"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Resumo do Pedido */}
          <div>
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-foreground">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {state.items.map((item) => (
                    <div key={item.book.id} className="flex justify-between items-center py-2 border-b">
                      <div>
                        <p className="font-medium text-foreground">{item.book.title}</p>
                        <p className="text-sm text-muted-foreground">{item.book.author}</p>
                        <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-foreground">
                        R${(item.book.price * item.quantity).toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                  ))}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold text-foreground">
                      <span>Total</span>
                      <span>R${totalPrice.toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}



