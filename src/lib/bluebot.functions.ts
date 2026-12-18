import { createServerFn } from '@tanstack/react-start';
import { chatInputSchema } from './bluebot-ai';

export const askBlueBot = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => chatInputSchema.parse(data))
  .handler(async ({ data }) => {
    const { generateBlueBotAnswer } = await import('./bluebot.server');
    return generateBlueBotAnswer(data, process.env['OPENROUTER_API_KEY']);
  });