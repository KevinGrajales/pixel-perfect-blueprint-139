import { z } from 'zod';
import { getAnswer, type Answer } from './bluebot';

export const BLUEBOT_MODEL = 'liquid/lfm-3-1.7b:free';
export const chatInputSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  history: z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(2000) }).strict()).max(12),
}).strict();
export type ChatInput = z.infer<typeof chatInputSchema>;
export type AIAnswer = Answer & { model?: string; requestId?: string };
export type ChatResult = { ok: true; answer: AIAnswer } | { ok: false; error: string };

export function needsHuman(text: string) {
  return getAnswer(text).kind === 'handoff' || /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?\d[\s().-]*){7,}|\b(?:mi nombre es|me llamo|mi direcci[oó]n|contrase[nñ]a|clave privada|pasaporte|documento de identidad|n[uú]mero de documento)\b/i.test(text);
}
export function safeHistory(history: ChatInput['history']) {
  // Drop sensitive turns and their paired replies, rather than transmitting personal content.
  let skipReply = false;
  return history.filter(turn => {
    if (turn.role === 'user') { skipReply = needsHuman(turn.content); return !skipReply; }
    return !skipReply && !needsHuman(turn.content);
  });
}
export const privacyAnswer: Answer = { kind: 'handoff', text: 'Esta solicitud requiere atención de un asesor humano. No compartas datos personales o financieros en este chat; tu mensaje no se enviará a OpenRouter.' };

export function providerError(status?: number): string {
  if (status === 401 || status === 403) return 'No se pudo validar la conexión de BlueBot. MotoBlue debe revisar la clave de OpenRouter. Puedes contactar con un asesor.';
  if (status === 429) return 'BlueBot alcanzó el límite de solicitudes del modelo gratuito. Inténtalo más tarde o contacta con un asesor.';
  if (status === 404) return 'El modelo gratuito de BlueBot no está disponible en este momento. No usaremos un modelo de pago. Inténtalo más tarde.';
  if (status && status >= 500) return 'OpenRouter no está disponible en este momento. Inténtalo más tarde o contacta con un asesor.';
  return 'No pudimos conectar con BlueBot. Revisa tu conexión e inténtalo de nuevo, o contacta con un asesor.';
}