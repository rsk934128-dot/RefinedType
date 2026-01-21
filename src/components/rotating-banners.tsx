'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

export function RotatingBanners() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const banners = [
    {
      headline: (
        <>
          Clear, Confident Writing.
          <br />
          Powered by AI.
        </>
      ),
      subheadline:
        'Bosra is a minimalist, professional AI writing partner that helps you generate ideas, rephrase text, and fix errors with confidence.',
      buttonText: 'Start Writing for Free',
    },
    {
      headline: (
        <>
          From Idea to Final Draft,
          <br />
          Faster.
        </>
      ),
      subheadline:
        'Generate structured articles, brainstorm ideas, or simply get unstuck. Bosra is your creative partner for any writing task.',
      buttonText: 'Get Started',
    },
    {
      headline: (
        <>
          Refine Your Voice.
          <br />
          Preserve Your Intent.
        </>
      ),
      subheadline:
        'Rephrase sentences for clarity and impact without losing your original message. Choose your tone, from professional to casual.',
      buttonText: 'Try The Editor',
    },
  ];

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {banners.map((banner, index) => (
          <CarouselItem key={index}>
            <div className="text-center py-20 px-4 sm:px-6 lg:px-8 min-h-[450px] flex flex-col justify-center">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline mb-4">
                {banner.headline}
              </h2>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
                {banner.subheadline}
              </p>
              <Link href="/editor" passHref>
                <Button size="lg">
                  {banner.buttonText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
