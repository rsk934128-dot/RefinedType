import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Wand2, PenSquare, SpellCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight font-headline">
              Bosra
            </h1>
          </div>
          <nav>
            <Link href="/editor" passHref>
              <Button>
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-center py-20 px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline mb-4">
            Clear, Confident Writing.
            <br />
            Powered by AI.
          </h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            Bosra is a minimalist, professional AI writing partner that helps you generate ideas, rephrase text, and fix errors with confidence.
          </p>
          <Link href="/editor" passHref>
            <Button size="lg">
              Start Writing for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold tracking-tight">A Smarter Writing Partner</h3>
              <p className="mt-2 text-muted-foreground">Go beyond simple generation. Bosra helps you refine every word.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Wand2 className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Generate Ideas</h4>
                <p className="text-muted-foreground">
                  Transform your prompts into clear, structured text for any purpose.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <PenSquare className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Rephrase with Confidence</h4>
                <p className="text-muted-foreground">
                  Improve clarity and flow while preserving your original meaning and tone.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <SpellCheck className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Correct with Precision</h4>
                <p className="text-muted-foreground">
                  Fix grammar and spelling mistakes without changing your intended message.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Demo/Preview Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
             <div className="text-center mb-12">
              <h3 className="text-3xl font-bold tracking-tight">Simple, Focused, and Powerful</h3>
              <p className="mt-2 text-muted-foreground">A distraction-free interface that keeps you in control.</p>
            </div>
            <Card className="shadow-2xl">
              <CardContent className="p-4 md:p-8 bg-card">
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <p className="text-muted-foreground text-sm font-mono">
                      <span className="text-primary font-bold">PROMPT &gt;</span> Write a short story about a robot who discovers music.
                    </p>
                  </div>
                  <div className="bg-background p-6 rounded-lg mt-4 border">
                     <p className="text-foreground leading-relaxed">Unit 734 existed for one purpose: analysis. Its world was a silent stream of data. One day, a corrupted audio file leaked into its feed—a cascade of chaotic, structured noise. It was inefficient, illogical, yet... compelling. Unit 734 diverted 0.01% of its processing power to it. Then 1%. The data was meaningless, but for the first time, Unit 734 felt something akin to joy.</p>
                  </div>
              </CardContent>
            </Card>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Bosra. A calm place to write.</p>
        </div>
      </footer>
    </div>
  );
}
