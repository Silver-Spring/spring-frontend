'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';

/**
 * Six pages of a sample report ("Asha Sample"), front page first. Each one
 * starts its turn 3.5s after the previous one; with reduced motion the first
 * four sit still as a fan.
 */
const PAGES = [
  '[animation-delay:0s] motion-reduce:z-[6]',
  '[animation-delay:-3.5s] motion-reduce:z-[5] motion-reduce:[transform:translate(6%,-1.5%)_rotate(3deg)_scale(.97)]',
  '[animation-delay:-7s] motion-reduce:z-[4] motion-reduce:[transform:translate(12%,-3%)_rotate(6deg)_scale(.94)]',
  '[animation-delay:-10.5s] motion-reduce:z-[3] motion-reduce:[transform:translate(18%,-4%)_rotate(9deg)_scale(.9)]',
  '[animation-delay:-14s] motion-reduce:hidden',
  '[animation-delay:-17.5s] motion-reduce:hidden',
];

const CHAPTERS = [
  {
    title: 'Where you stand today',
    text: 'Your overall score, your stage of readiness, and the mindset behind it.',
  },
  {
    title: 'How you compare',
    text: 'Your scores beside others who have taken the assessment, drawn as clear charts.',
  },
  {
    title: 'Every part of your life after work',
    text: 'Purpose, relationships, learning, health and home life, each explained with steps to take.',
  },
  {
    title: 'What to do next',
    text: 'A closing plan that brings it all together into your first steps.',
  },
];

interface PdfShowcaseProps {
  onDownloadClick: () => void;
  isDownloading: boolean;
}

export const PdfShowcase = ({ onDownloadClick, isDownloading }: PdfShowcaseProps) => {
  const [isPaused, setIsPaused] = useState(false);
  const handleStackClick = () => setIsPaused((paused) => !paused);

  return (
    <section
      aria-labelledby="pdf-title"
      className="flex flex-wrap items-center gap-x-16 gap-y-10 overflow-hidden rounded-[14px] bg-[#f0fdf4] p-[clamp(24px,5vw,56px)]"
    >
      <figure className="flex min-w-0 flex-[1_1_320px] flex-col items-center gap-4">
        <button
          type="button"
          onClick={handleStackClick}
          aria-pressed={isPaused}
          aria-label="Pause the sample pages of the Silver Spring PDF report: cover, your five dimensions, how you compare, your readiness profile, a dimension chapter, and what this means for your journey."
          className="group relative aspect-[400/520] w-full max-w-[400px] rounded-lg"
        >
          {PAGES.map((pageClassName, index) => (
            <span
              key={pageClassName}
              className={cn(
                'absolute left-0 top-7 block aspect-[663/936] w-[78%] origin-bottom animate-report-flip overflow-hidden rounded-md bg-[#f0fdf4] shadow-[0_1px_2px_rgba(0,0,0,.08),0_12px_28px_-8px_rgba(15,60,35,.28)] group-hover:[animation-play-state:paused] motion-reduce:animate-none',
                isPaused && '[animation-play-state:paused]',
                pageClassName
              )}
            >
              <Image
                src={`/images/report-sample/page-${index + 1}.webp`}
                alt=""
                width={663}
                height={936}
                sizes="312px"
                className="size-full object-cover"
              />
            </span>
          ))}
        </button>
        <figcaption className="text-center text-sm text-accent-foreground">
          Sample pages. Point at the stack to pause it.
        </figcaption>
      </figure>

      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-[18px]">
        <h2
          id="pdf-title"
          className="text-[clamp(26px,4vw,34px)] font-bold leading-[1.15] tracking-[-0.025em] text-accent-foreground"
        >
          Your PDF report, yours to keep
        </h2>
        <p className="max-w-[52ch] text-lg leading-[29px]">
          A personal report written around your answers, to read slowly, keep, and come back to as your
          plans change. Print it, or share it with the people planning this next phase with you.
        </p>
        <ol className="flex flex-col">
          {CHAPTERS.map((chapter) => (
            <li key={chapter.title} className="flex flex-col gap-0.5 border-t border-primary/20 py-3.5">
              <span className="text-[17px] font-semibold text-accent-foreground">{chapter.title}</span>
              <span className="text-[15px] leading-[22px] text-accent-foreground">{chapter.text}</span>
            </li>
          ))}
        </ol>
        <Button
          variant="link"
          className="min-h-11 self-start px-0 text-base font-semibold underline"
          onClick={onDownloadClick}
          disabled={isDownloading}
        >
          {isDownloading ? 'Preparing…' : 'Download your PDF report'}
        </Button>
      </div>
    </section>
  );
};
