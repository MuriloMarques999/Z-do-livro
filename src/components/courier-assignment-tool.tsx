'use client';

import { useState } from 'react';
import { getCourierSuggestion } from '@/app/actions';
import type { Order, Courier } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Loader2, Sparkles, UserCheck } from 'lucide-react';
import type { SuggestBestCourierOutput } from '@/ai/flows/suggest-best-courier';
import { Badge } from './ui/badge';

interface CourierAssignmentToolProps {
  order: Order;
  availableCouriers: Courier[];
}

export function CourierAssignmentTool({ order, availableCouriers }: CourierAssignmentToolProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestBestCourierOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSuggestCourier = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);

    const payload = {
      orderId: order.id,
      merchantLocation: order.merchantLocation,
      deliveryAddress: order.deliveryAddress,
      availableCouriers: availableCouriers,
    };

    const result = await getCourierSuggestion(payload);

    if (result.success) {
      setSuggestion(result.data);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  };

  const suggestedCourier = suggestion ? availableCouriers.find(c => c.courierId === suggestion.courierId) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-primary w-5 h-5" />
          <span>Atribuição de Entregador</span>
        </CardTitle>
        <CardDescription>Use IA para encontrar o melhor entregador para este pedido.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold">Entregadores Disponíveis</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableCouriers.map(c => (
                <Badge variant="secondary" key={c.courierId}>{c.name}</Badge>
              ))}
              {availableCouriers.length === 0 && <p className="text-sm text-muted-foreground">Nenhum entregador disponível.</p>}
            </div>
          </div>

          <Button onClick={handleSuggestCourier} disabled={isLoading || availableCouriers.length === 0} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <span>Analisando...</span>
              </>
            ) : (
              'Sugerir Melhor Entregador'
            )}
          </Button>

          {error && <p className="text-sm text-destructive">{error}</p>}
          
          {suggestion && suggestedCourier && (
            <div className="mt-4 p-4 bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                    <div className="bg-primary text-primary-foreground p-2 rounded-full">
                        <UserCheck className="h-5 w-5" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Melhor Entregador: {suggestedCourier.name}</h4>
                        <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                    </div>
                </div>
                <Button className="w-full mt-4">Atribuir {suggestedCourier.name}</Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
