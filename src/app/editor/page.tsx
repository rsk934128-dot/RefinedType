import { WritingAssistant } from '@/components/writing-assistant';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function EditorPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-card">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight font-headline">
              Bosra
            </h1>
          </Link>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <WritingAssistant />
      </main>
    </div>
  );
}
