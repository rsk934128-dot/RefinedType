import { NextRequest, NextResponse } from 'next/server';
import { generateTextFromPrompt } from '@/ai/flows/generate-text-from-prompt';

export async function POST(req: NextRequest) {
  try {
    const { prompt, tone } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const result = await generateTextFromPrompt({ prompt, tone });
    return NextResponse.json({ text: result.generatedText });
  } catch (error) {
    console.error('Error in /api/generate:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: `Failed to generate text: ${errorMessage}` }, { status: 500 });
  }
}
