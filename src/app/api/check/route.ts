import { NextRequest, NextResponse } from 'next/server';
import { checkGrammarAndSpelling } from '@/ai/flows/check-grammar-and-spelling';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const result = await checkGrammarAndSpelling({ text });
    return NextResponse.json({ text: result.correctedText });
  } catch (error) {
    console.error('Error in /api/check:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: `Failed to check text: ${errorMessage}` }, { status: 500 });
  }
}
