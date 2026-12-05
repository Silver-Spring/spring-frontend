'use client';

import { Button } from '@/components/ui/button';
import { RichText } from '@/components/ui/rich-text';
import { cn } from '@/lib/utils';
import {
  dimensionTheme,
  formatReportPrice,
  REPORT_HEADING,
  REPORT_LEAD,
  REPORT_NOTE,
  REPORT_SECTION,
  type Report,
} from './report-theme';

/** Locked blocks hold placeholders only: the real values never reach the page. */
const BLURRED = 'pointer-events-none select-none blur-[6px]';

const PLACEHOLDER_BAR_HEIGHTS = [82, 86, 80, 88, 76];

const EXAMPLE_ACTIONS = [
  'Give one hour each week to something you are curious about, with no goal but to enjoy it.',
  'Meet one person you know from work somewhere that has nothing to do with work.',
];

const LOCKED_ACTIONS = [
  'A step from your own assessment appears here.',
  'Another step from your assessment appears here.',
];

const ACTION_ROW = 'grid grid-cols-[40px_1fr] gap-3 border-b border-border';

const PlaceholderCharts = ({ colors }: { colors: string[] }) => (
  <div
    aria-hidden="true"
    className={cn('grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 rounded-[14px] border border-border p-6', BLURRED)}
  >
    <svg viewBox="0 0 300 160" preserveAspectRatio="none" className="h-40 w-full border-b border-border">
      {PLACEHOLDER_BAR_HEIGHTS.map((height, index) => (
        <rect
          key={height}
          x={16 + index * 56}
          y={160 - height * 1.6}
          width={44}
          height={height * 1.6}
          rx={6}
          fill={colors[index % colors.length]}
        />
      ))}
    </svg>
    <svg viewBox="0 0 300 280" className="h-40 w-full">
      <polygon points="150,40 254.6,116 214.7,239 85.3,239 45.4,116" className="fill-none stroke-border" />
      <polygon points="150,74 216,128 190,205 103,206 82,128" className="fill-chart-5/60 stroke-chart-3" />
      <polygon points="150,74 212,130 194,210 106,212 84,128" className="fill-primary/45 stroke-primary stroke-2" />
    </svg>
  </div>
);

interface LockedReportProps {
  report: Report;
  onUnlockClick: () => void;
}

export const LockedReport = ({ report, onUnlockClick }: LockedReportProps) => {
  const [first, second, third] = report.previewParagraphs;
  const areas = [...report.areas].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-14">
      <section id="today" aria-labelledby="h-today" className="flex scroll-mt-24 flex-col gap-5">
        <h1 id="h-today" className="text-[clamp(32px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
          Where you stand today
        </h1>
        <div className="flex max-w-[64ch] flex-col gap-[18px] text-[19px] leading-[33px]">
          <p className="font-semibold">{report.userFirstName ? `Dear ${report.userFirstName},` : 'Hello,'}</p>
          {[first, second].filter(Boolean).map((paragraph) => (
            <p key={paragraph}>
              <RichText content={paragraph} />
            </p>
          ))}
          <p>
            Your {report.totalScore} is not one story. It is five, and they do not all move at the same
            pace. One of them is quietly asking for your attention before the others.
          </p>
          {third && (
            <p>
              <RichText content={third} />
            </p>
          )}
          <p>
            This is not a test you pass or fail. It is a mirror, held up early enough for you to do
            something with what you see.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[15px] text-muted-foreground">
            The one line that captures your mindset today is in your full report.
          </span>
          <span className="flex flex-col text-right">
            <span className="font-semibold">Rajat Mathur</span>
            <span className={REPORT_NOTE}>Founder, Silver Spring</span>
          </span>
        </div>
      </section>

      <section id="areas" aria-labelledby="h-areas" className={REPORT_SECTION}>
        <h2 id="h-areas" className={REPORT_HEADING}>
          Every part of your life after work
        </h2>
        <p className={REPORT_LEAD}>
          Who you are, who you share your days with, what keeps you curious, how your body feels, what
          home becomes. {report.areasSummary}
        </p>
        <ul aria-hidden="true" className={cn('grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5', BLURRED)}>
          {areas.map((area) => {
            const theme = dimensionTheme(area.displayOrder);
            return (
              <li key={area.sectionType} className={cn('flex min-h-[52px] items-center gap-3 rounded-[10px] px-3.5 py-2.5', theme.tint)}>
                <svg viewBox="0 0 12 12" className="size-3 shrink-0">
                  <circle cx="6" cy="6" r="6" fill={area.color} />
                </svg>
                <span className="flex-1 font-semibold">{area.name}</span>
                <b className={cn('text-xl tabular-nums', theme.text)}>00</b>
              </li>
            );
          })}
        </ul>
        <span className="sr-only">Your five area scores are in your full report.</span>
        <span className={REPORT_NOTE}>
          Which one is asking for you first? Your five scores, and what each one means, are in your full
          report.
        </span>
      </section>

      <section id="compare" aria-labelledby="h-compare" className={REPORT_SECTION}>
        <h2 id="h-compare" className={REPORT_HEADING}>
          How you compare
        </h2>
        <p className={REPORT_LEAD}>
          Here is what your total cannot tell you: <strong>{report.compareTeaser}</strong> Knowing the
          difference changes where you begin.
        </p>
        <PlaceholderCharts colors={areas.map((area) => area.color)} />
        <span className={REPORT_NOTE}>
          Your scores beside others who have taken the assessment. Cohort comparisons are for context
          and do not mean better or worse.
        </span>
      </section>

      <section id="next" aria-labelledby="h-next" className={REPORT_SECTION}>
        <h2 id="h-next" className={REPORT_HEADING}>
          What to do next
        </h2>
        <p className={REPORT_LEAD}>
          A rich next chapter rarely begins with a grand plan. It begins with one small thing you
          actually do. Here are two examples of the kind of step we mean.
        </p>
        <ol className="flex flex-col border-t border-border">
          {EXAMPLE_ACTIONS.map((action, index) => (
            <li key={action} className={cn(ACTION_ROW, 'py-[18px] text-[19px] leading-[30px]')}>
              <b className="text-primary tabular-nums">{index + 1}</b>
              <span>{action}</span>
            </li>
          ))}
          {LOCKED_ACTIONS.map((action, index) => (
            <li key={action} aria-hidden="true" className={cn(ACTION_ROW, 'py-4 text-[17px]')}>
              <b className="tabular-nums">{EXAMPLE_ACTIONS.length + index + 1}</b>
              <span className={BLURRED}>{action}</span>
            </li>
          ))}
        </ol>
        <span className={REPORT_NOTE}>
          The two above are examples. Your five recommended actions are in your full report.
        </span>
      </section>

      <div className="flex flex-col items-start gap-3.5 rounded-[14px] bg-accent p-8">
        <p className="max-w-[32ch] text-[26px] font-bold leading-9 text-primary">
          You have seen the number. Now see what is behind it.
        </p>
        <Button className="h-auto min-h-12 whitespace-normal px-5 text-base font-semibold" onClick={onUnlockClick}>
          Unlock your full report, {formatReportPrice(report.priceAmount)}
        </Button>
      </div>
    </div>
  );
};
