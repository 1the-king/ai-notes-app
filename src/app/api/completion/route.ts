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
      model: openrouter('google/gemini-2.0-flash-001'),
      system: 'You are a helpful assistant that improves notes.',
      prompt,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error('API Error details:', {
      message: error.message,
      stack: error.stack,
      cause: error.cause
    });
    return new Response(JSON.stringify({ 
      error: 'Summarization failed',
      details: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
