import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { orders } from "@/lib/data";
import { ArrowLeft, MapPin, Package, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface OrderDetailPageProps {
  params: {
    id: string;
  };
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order = orders.find(order => order.id === params.id);

  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/dashboard/orders">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Voltar</span>
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">Pedido #{order.id}</h1>
          <p className="text-muted-foreground">Detalhes do pedido</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Informações do Cliente */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Cliente</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-foreground">{order.customerName}</p>
              <p className="text-sm text-muted-foreground">Cliente</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Status do Pedido</p>
              <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                {order.status}
              </Badge>
            </div>
            <div>
              <p className="font-medium text-foreground">Data do Pedido</p>
              <p className="text-sm text-muted-foreground">{order.date}</p>
            </div>
          </CardContent>
        </Card>

        {/* Endereço de Entrega */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Endereço de Entrega</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-medium text-foreground">{order.deliveryAddress.street}</p>
              <p className="text-muted-foreground">{order.deliveryAddress.city}</p>
              <p className="text-muted-foreground">CEP: {order.deliveryAddress.zip}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Itens do Pedido */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Itens do Pedido</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">Quantidade: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">R${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                  <p className="text-sm text-muted-foreground">R${item.price.toFixed(2).replace('.', ',')} cada</p>
                </div>
              </div>
            ))}
            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold text-foreground">
                <span>Total do Pedido</span>
                <span>R${order.total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}