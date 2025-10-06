'use server';

import { suggestBestCourier, type SuggestBestCourierInput } from '@/ai/flows/suggest-best-courier';

export async function getCourierSuggestion(input: SuggestBestCourierInput) {
  try {
    const result = await suggestBestCourier(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getCourierSuggestion:', error);
    const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
    return { success: false, error: `Falha ao obter sugestão de entregador: ${errorMessage}` };
  }
}
