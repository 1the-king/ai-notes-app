import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// OpenRouter setup
const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  const { prompt }: { prompt: string } = await req.json();

  const result = streamText({
    model: openrouter('google/gemini-flash-1.5'), // You can change this to any OpenRouter model
    system: 'You are a helpful assistant that improves notes. You make them clearer, more concise, and professional while maintaining the original meaning.',
    prompt,
  });

  return result.toTextStreamResponse();
}
