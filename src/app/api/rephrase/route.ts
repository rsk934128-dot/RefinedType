import { NextRequest, NextResponse } from 'next/server';
import { rephraseText } from '@/ai/flows/rephrase-existing-text';

export async function POST(req: NextRequest) {
  try {
    const { text, tone } = await req.json();
    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const result = await rephraseText({ text, tone });
    return NextResponse.json({ text: result.rephrasedText });
  } catch (error) {
    console.error('Error in /api/rephrase:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: `Failed to rephrase text: ${errorMessage}` }, { status: 500 });
  }
}
