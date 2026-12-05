import type { ResultReportQuery } from '@/gql/graphql';

export type Report = ResultReportQuery['resultReport'];

/**
 * Inks and tints for the five areas, in display order. Dots, bars and wheel
 * segments use the area colour from the query through SVG `fill`.
 */
export const DIMENSION_THEME: { text: string; tint: string }[] = [
  { text: 'text-[#15803d]', tint: 'bg-[#dcfce7]' },
  { text: 'text-[#0e7490]', tint: 'bg-[#cffafe]' },
  { text: 'text-[#4f46e5]', tint: 'bg-[#e0e7ff]' },
  { text: 'text-[#4d7c0f]', tint: 'bg-[#ecfccb]' },
  { text: 'text-[#047857]', tint: 'bg-[#d1fae5]' },
];

/** `displayOrder` starts at 1. */
export const dimensionTheme = (displayOrder: number) =>
  DIMENSION_THEME[(Math.max(displayOrder, 1) - 1) % DIMENSION_THEME.length];

/** ₹2,500, with paise only when there are some. */
export const formatReportPrice = (paise: number): string =>
  `₹${(paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

export const REPORT_SECTION =
  'flex scroll-mt-24 flex-col gap-4 border-t border-border pt-10';
export const REPORT_HEADING = 'text-[32px] font-bold leading-[38px] tracking-[-0.025em]';
export const REPORT_LEAD = 'max-w-[58ch] text-lg leading-[30px]';
export const REPORT_NOTE = 'text-sm text-muted-foreground';

export type FullReport = NonNullable<Report['full']>;
export type ReportSectionResult = FullReport['sections'][number];

export const shortAreaName = (name: string): string => name.replace(/\s+Readiness$/i, '');
