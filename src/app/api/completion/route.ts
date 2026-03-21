import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { prompt }: { prompt: string } = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error('OPENROUTER_API_KEY is not set');
    }

    // Initialize provider inside handler to ensure env vars are ready
    const openrouter = createOpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey,
      compatibility: 'compatible',
    });

    const result = streamText({
      model: openrouter('google/gemini-flash-1.5'),
      system: 'You are a helpful assistant that improves notes.',
      prompt,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error('Summarization Error:', error);
    return new Response(JSON.stringify({ 
      error: 'Summarization failed',
      details: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
