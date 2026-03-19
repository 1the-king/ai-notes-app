import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { prompt }: { prompt: string } = await req.json();

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: 'You are a helpful assistant that improves notes. You make them clearer, more concise, and professional while maintaining the original meaning.',
    prompt,
  });

  return result.toDataStreamResponse();
}
