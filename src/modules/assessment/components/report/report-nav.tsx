'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Download } from 'lucide-react';
import { formatReportPrice, type Report } from './report-theme';

const CHAPTERS = [
  { href: '#today', title: 'Where you stand today' },
  { href: '#areas', title: 'Every part of your life after work' },
  { href: '#compare', title: 'How you compare' },
  { href: '#next', title: 'What to do next' },
];

interface ReportNavProps {
  report: Report;
  onUnlockClick: () => void;
  onDownloadClick: () => void;
  isDownloading?: boolean;
}

export const ReportNav = ({
  report,
  onUnlockClick,
  onDownloadClick,
  isDownloading = false,
}: ReportNavProps) => {
  const isLocked = !report.full;

  return (
    <nav aria-label="Your report" className="flex flex-col gap-5 lg:sticky lg:top-24 lg:w-[260px] lg:shrink-0">
      <div className="flex flex-col gap-0.5">
        <span className="text-[15px] text-muted-foreground">{isLocked ? 'Your result' : 'Your report'}</span>
        <span className="text-[52px] font-bold leading-[1.05] tracking-[-0.035em] text-primary tabular-nums">
          {report.totalScore}
          <span className="text-xl font-normal tracking-normal text-muted-foreground">
            {' '}
            / {report.maxScore}
          </span>
        </span>
        {report.stageLabel && <span className="text-xl font-bold">{report.stageLabel}</span>}
      </div>

      <ol className="flex flex-col gap-0.5 border-t border-border pt-4">
        {CHAPTERS.map((chapter, index) => {
          const isOpen = !isLocked || index === 0;
          return (
            <li key={chapter.href}>
              <a
                href={chapter.href}
                className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
              >
                <span className="font-semibold leading-[22px]">{chapter.title}</span>
                {isLocked && (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 text-[13px]',
                      isOpen ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn('size-2 rounded-full border-[1.5px] border-current', isOpen && 'bg-current')}
                    />
                    {isOpen ? 'Opening shown' : 'In your full report'}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2">
        {isLocked ? (
          <>
            <Button className="h-auto min-h-12 whitespace-normal px-4 text-base font-semibold" onClick={onUnlockClick}>
              Get your full report, {formatReportPrice(report.priceAmount)}
            </Button>
            <span className="text-[13px] text-muted-foreground">
              One-time payment. Includes your PDF to download and keep.
            </span>
          </>
        ) : (
          <>
            <Button
              className="h-auto min-h-12 gap-2.5 whitespace-normal px-4 text-base font-semibold"
              onClick={onDownloadClick}
              disabled={isDownloading}
            >
              <Download aria-hidden="true" className="size-[18px]" />
              {isDownloading ? 'Preparing…' : 'Download your PDF report'}
            </Button>
            <span className="text-[13px] text-muted-foreground">
              Print it, or share it with the people planning this phase with you.
            </span>
          </>
        )}
      </div>
    </nav>
  );
};
