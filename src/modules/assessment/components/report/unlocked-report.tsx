'use client';

import { RichText } from '@/components/ui/rich-text';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { CompareBars } from './compare-bars';
import { PdfShowcase } from './pdf-showcase';
import { ReadinessWheel } from './readiness-wheel';
import {
  dimensionTheme,
  REPORT_HEADING,
  REPORT_NOTE,
  REPORT_SECTION,
  type Report,
  type ReportSectionResult,
} from './report-theme';

const Paragraph = ({ content }: { content: string }) => (
  <p>
    <RichText content={content} />
  </p>
);

interface AreaDetailProps {
  section: ReportSectionResult;
  total: number;
  cohortLabel: string | null;
}

const AreaDetail = ({ section, total, cohortLabel }: AreaDetailProps) => (
  <div
    className={cn(
      'flex animate-in flex-col gap-3.5 rounded-[14px] px-7 py-6 fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none',
      dimensionTheme(section.displayOrder).tint
    )}
  >
    <div className="flex flex-col gap-0.5">
      <b className="text-[22px] tracking-[-0.01em]">{section.name}</b>
      {section.subtitle && <span className="text-[15px] text-muted-foreground">{section.subtitle}</span>}
    </div>
    {section.gapSentence && <p className="font-medium">{section.gapSentence}</p>}
    <div className="flex flex-wrap gap-x-8 gap-y-1 text-[15px] tabular-nums">
      <span>
        Score{' '}
        <b className="text-lg">
          {section.score} / {section.maxScore}
        </b>
      </span>
      <span>
        Contribution <b className="text-lg">{Math.round((section.score / (total || 1)) * 100)}%</b> of {total}
      </span>
      {cohortLabel && section.average !== null && section.average !== undefined && (
        <span>
          {cohortLabel} <b className="text-lg">{section.average}</b>
        </span>
      )}
    </div>
    {section.narrative && (
      <p className="whitespace-pre-line text-lg leading-[29px]">
        <RichText content={section.narrative} />
      </p>
    )}
  </div>
);

interface UnlockedReportProps {
  report: Report;
  onDownloadClick: () => void;
  isDownloading: boolean;
}

export const UnlockedReport = ({ report, onDownloadClick, isDownloading }: UnlockedReportProps) => {
  const [selected, setSelected] = useState(0);
  const full = report.full;
  if (!full) return null;

  const sections = [...full.sections].sort((a, b) => a.displayOrder - b.displayOrder);
  const current = sections[selected] ?? sections[0];
  const cohortLabel = full.cohortLabel ?? null;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-14">
      <section id="today" aria-labelledby="h-today" className="flex scroll-mt-24 flex-col gap-5">
        <h1 id="h-today" className="text-[clamp(32px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
          Where you stand today
        </h1>
        <div className="flex max-w-[64ch] flex-col gap-[18px] text-[19px] leading-[33px]">
          <p className="font-semibold">{report.userFirstName ? `Dear ${report.userFirstName},` : 'Hello,'}</p>
          {full.paragraphs.slice(0, 2).map((paragraph) => (
            <Paragraph key={paragraph} content={paragraph} />
          ))}
          <Paragraph content={full.standingSentence} />
          {full.paragraphs.slice(2).map((paragraph) => (
            <Paragraph key={paragraph} content={paragraph} />
          ))}
          <p>
            This is not a test you pass or fail. It is a mirror, held up early enough for you to do
            something with what you see.
          </p>
        </div>
        {full.keyMindset && (
          <figure className="flex flex-col gap-2.5 rounded-[14px] bg-accent px-8 py-7">
            <figcaption className="text-[15px] font-semibold text-accent-foreground">Your key mindset</figcaption>
            <blockquote className="text-[26px] italic leading-9 text-primary">
              <RichText content={full.keyMindset} />
            </blockquote>
          </figure>
        )}
        <span className="flex flex-col">
          <span className="font-semibold">Rajat Mathur</span>
          <span className={REPORT_NOTE}>Founder, Silver Spring</span>
        </span>
      </section>

      <section id="areas" aria-labelledby="h-areas" className={cn(REPORT_SECTION, 'gap-6')}>
        <div className="flex flex-col gap-1.5">
          <h2 id="h-areas" className={REPORT_HEADING}>
            Every part of your life after work
          </h2>
          <p className="text-muted-foreground">Point at or tap an area of your wheel to read about it.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-7">
          <ReadinessWheel sections={sections} total={report.totalScore} selected={selected} onSelect={setSelected} />
          <ul className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5">
            {sections.map((section, index) => {
              const theme = dimensionTheme(section.displayOrder);
              const isSelected = index === selected;
              return (
                <li key={section.sectionType}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setSelected(index)}
                    onFocus={() => setSelected(index)}
                    onClick={() => setSelected(index)}
                    className={cn(
                      'flex min-h-[52px] w-full items-center gap-3 rounded-[10px] border px-3.5 py-2.5 text-left transition-colors',
                      isSelected ? cn('border-current', theme.tint, theme.text) : 'border-border bg-background'
                    )}
                  >
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0">
                      <circle cx="6" cy="6" r="6" fill={section.color} />
                    </svg>
                    <span className="flex-1 font-semibold text-foreground">{section.name}</span>
                    <b className={cn('text-xl tabular-nums', theme.text)}>{section.score}</b>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div aria-live="polite">
          {current && (
            <AreaDetail key={current.sectionType} section={current} total={report.totalScore} cohortLabel={cohortLabel} />
          )}
        </div>
      </section>

      <section id="compare" aria-labelledby="h-compare" className={REPORT_SECTION}>
        <div className="flex flex-col gap-1.5">
          <h2 id="h-compare" className={REPORT_HEADING}>
            How you compare
          </h2>
          {full.compareSummary && <p className="text-muted-foreground">{full.compareSummary}</p>}
        </div>
        <CompareBars sections={sections} cohortLabel={cohortLabel} />
        <p className={REPORT_NOTE}>
          Cohort comparisons are provided for contextual understanding and are not indicative of better
          or worse performance.
        </p>
      </section>

      {full.actions.length > 0 && (
        <section id="next" aria-labelledby="h-next" className={REPORT_SECTION}>
          <h2 id="h-next" className={REPORT_HEADING}>
            What to do next
          </h2>
          <ol className="flex flex-col border-t border-border">
            {full.actions.map((action, index) => (
              <li key={action} className="grid grid-cols-[40px_1fr] gap-3 border-b border-border py-[18px] text-[19px] leading-[30px]">
                <b className="text-primary tabular-nums">{index + 1}</b>
                <span>{action}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <PdfShowcase onDownloadClick={onDownloadClick} isDownloading={isDownloading} />
    </div>
  );
};
