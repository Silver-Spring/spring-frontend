import { cn } from '@/lib/utils';
import { dimensionTheme, shortAreaName, type ReportSectionResult } from './report-theme';

interface CompareBarsProps {
  sections: ReportSectionResult[];
  /** Null when the group is too small to compare against. */
  cohortLabel: string | null;
}

const percent = (value: number, max: number) => `${Math.min(Math.max((value / (max || 1)) * 100, 0), 100)}%`;

export const CompareBars = ({ sections, cohortLabel }: CompareBarsProps) => (
  <div className="flex flex-col gap-[18px] rounded-[14px] border border-border p-6">
    {sections.map((section) => (
      <div
        key={section.sectionType}
        className="grid grid-cols-[minmax(96px,170px)_1fr_40px] items-center gap-3"
      >
        <span className="text-[15px] font-semibold">{shortAreaName(section.name)}</span>
        <svg aria-hidden="true" className="h-[22px] w-full overflow-visible">
          <rect x="0" y="4" width="100%" height="14" rx="7" fill={section.color} fillOpacity="0.18" />
          <rect x="0" y="4" width={percent(section.score, section.maxScore)} height="14" rx="7" fill={section.color} />
          {cohortLabel && section.average !== null && section.average !== undefined && (
            <rect x={percent(section.average, section.maxScore)} y="0" width="3" height="22" rx="1.5" className="fill-foreground">
              <title>{`${cohortLabel}: ${section.average}`}</title>
            </rect>
          )}
        </svg>
        <b className={cn('tabular-nums', dimensionTheme(section.displayOrder).text)}>
          {section.score}
          {cohortLabel && section.average !== null && section.average !== undefined && (
            <span className="sr-only">
              , {cohortLabel}: {section.average}
            </span>
          )}
        </b>
      </div>
    ))}
    {cohortLabel ? (
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <span aria-hidden="true" className="h-3.5 w-[3px] rounded-sm bg-foreground" />
        {cohortLabel}
      </span>
    ) : (
      <span className="text-sm text-muted-foreground">
        There are not enough results in your group yet to compare.
      </span>
    )}
  </div>
);
