import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// OpenRouter setup
const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { prompt }: { prompt: string } = await req.json();

    if (!process.env.OPENROUTER_API_KEY) {
      throw new Error('OPENROUTER_API_KEY is not set');
    }

    const result = streamText({
      model: openrouter('google/gemini-2.0-flash-001'), // Using a more standard OpenRouter model ID
      system: 'You are a helpful assistant that improves notes. You make them clearer, more concise, and professional while maintaining the original meaning.',
      prompt,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error('Completion error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
