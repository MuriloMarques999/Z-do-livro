'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest the best courier for an order based on availability, location, and delivery history.
 *
 * - suggestBestCourier - A function that takes order details and returns the suggested courier.
 * - SuggestBestCourierInput - The input type for the suggestBestCourier function.
 * - SuggestBestCourierOutput - The return type for the suggestBestCourier function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestBestCourierInputSchema = z.object({
  orderId: z.string().describe('The ID of the order to be delivered.'),
  merchantLocation: z
    .object({
      latitude: z.number().describe('The latitude of the merchant location.'),
      longitude: z.number().describe('The longitude of the merchant location.'),
    })
    .describe('The location of the merchant.'),
  deliveryAddress: z
    .object({
      latitude: z.number().describe('The latitude of the delivery address.'),
      longitude: z.number().describe('The longitude of the delivery address.'),
    })
    .describe('The delivery address for the order.'),
  availableCouriers: z
    .array(
      z.object({
        courierId: z.string().describe('The ID of the courier.'),
        currentLocation: z
          .object({
            latitude: z.number().describe('The latitude of the courier location.'),
            longitude: z.number().describe('The longitude of the courier location.'),
          })
          .describe('The current location of the courier.'),
        deliveryHistory: z
          .array(
            z.object({
              orderId: z.string().describe('The ID of the delivered order.'),
              deliveryTime: z
                .number()
                .describe('The delivery time in minutes for the delivered order.'),
            })
          )
          .describe('The delivery history of the courier.'),
      })
    )
    .describe('A list of available couriers with their details.'),
});

export type SuggestBestCourierInput = z.infer<typeof SuggestBestCourierInputSchema>;

const SuggestBestCourierOutputSchema = z.object({
  courierId: z.string().describe('O ID do entregador sugerido.'),
  reason: z.string().describe('A razão para sugerir este entregador.'),
});

export type SuggestBestCourierOutput = z.infer<typeof SuggestBestCourierOutputSchema>;

export async function suggestBestCourier(
  input: SuggestBestCourierInput
): Promise<SuggestBestCourierOutput> {
  return suggestBestCourierFlow(input);
}

const suggestBestCourierPrompt = ai.definePrompt({
  name: 'suggestBestCourierPrompt',
  input: {schema: SuggestBestCourierInputSchema},
  output: {schema: SuggestBestCourierOutputSchema},
  prompt: `Você é um assistente de IA que ajuda lojistas a selecionar o melhor entregador para seus pedidos.

Dados os seguintes detalhes do pedido e os entregadores disponíveis, sugira o entregador mais adequado com base em sua disponibilidade, localização e histórico de entregas.

Considere a distância entre a localização atual do entregador, a localização do lojista e o endereço de entrega. Além disso, considere o desempenho de entrega anterior do entregador.

ID do Pedido: {{{orderId}}}
Localização do Lojista: Latitude: {{{merchantLocation.latitude}}}, Longitude: {{{merchantLocation.longitude}}}
Endereço de Entrega: Latitude: {{{deliveryAddress.latitude}}}, Longitude: {{{deliveryAddress.longitude}}}
Entregadores Disponíveis:
{{#each availableCouriers}}
ID do Entregador: {{{courierId}}}
Localização Atual: Latitude: {{{currentLocation.latitude}}}, Longitude: {{{currentLocation.longitude}}}
Histórico de Entregas:
{{#each deliveryHistory}}
ID do Pedido: {{{orderId}}}, Tempo de Entrega: {{{deliveryTime}}} minutos
{{/each}}
{{/each}}

Com base nessas informações, o melhor entregador é:
ID do Entregador:`,
});

const suggestBestCourierFlow = ai.defineFlow(
  {
    name: 'suggestBestCourierFlow',
    inputSchema: SuggestBestCourierInputSchema,
    outputSchema: SuggestBestCourierOutputSchema,
  },
  async input => {
    const {output} = await suggestBestCourierPrompt(input);
    return output!;
  }
);
