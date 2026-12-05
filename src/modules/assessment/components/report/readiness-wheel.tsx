'use client';

import { cn } from '@/lib/utils';
import { dimensionTheme, shortAreaName, type ReportSectionResult } from './report-theme';

const CENTER = 200;
const OUTER = 180;
const INNER = 112;
const GAP_DEGREES = 2;

/** 0 degrees is twelve o'clock, angles run clockwise. */
const point = (radius: number, degrees: number) => {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return `${(CENTER + radius * Math.cos(radians)).toFixed(1)} ${(CENTER + radius * Math.sin(radians)).toFixed(1)}`;
};

const segmentPath = (start: number, end: number) => {
  const large = end - start > 180 ? 1 : 0;
  return [
    `M${point(OUTER, start)}`,
    `A${OUTER} ${OUTER} 0 ${large} 1 ${point(OUTER, end)}`,
    `L${point(INNER, end)}`,
    `A${INNER} ${INNER} 0 ${large} 0 ${point(INNER, start)}`,
    'Z',
  ].join(' ');
};

const buildSegments = (sections: ReportSectionResult[]) => {
  const sum = sections.reduce((value, section) => value + section.score, 0) || 1;
  return sections.map((section, index) => {
    const before = sections.slice(0, index).reduce((value, item) => value + item.score, 0);
    const start = (before / sum) * 360 + GAP_DEGREES / 2;
    const end = ((before + section.score) / sum) * 360 - GAP_DEGREES / 2;
    return { section, path: segmentPath(start, Math.max(end, start)) };
  });
};

interface ReadinessWheelProps {
  sections: ReportSectionResult[];
  total: number;
  selected: number;
  onSelect: (index: number) => void;
}

export const ReadinessWheel = ({ sections, total, selected, onSelect }: ReadinessWheelProps) => {
  const current = sections[selected];
  const description = sections.map((section) => `${shortAreaName(section.name)} ${section.score}`).join(', ');

  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={`Section breakdown wheel. Total ${total}. ${description}.`}
      className="h-auto w-full max-w-[330px] flex-[1_1_260px] overflow-visible"
    >
      {buildSegments(sections).map(({ section, path }, index) => (
        <path
          key={section.sectionType}
          d={path}
          fill={section.color}
          onMouseEnter={() => onSelect(index)}
          onClick={() => onSelect(index)}
          className={cn(
            'origin-[200px_200px] cursor-pointer transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none',
            index === selected ? 'scale-105 opacity-100' : 'opacity-45'
          )}
        />
      ))}
      {current && (
        <>
          <text
            x="200"
            y="206"
            textAnchor="middle"
            className={cn('fill-current text-[60px] font-bold tracking-[-2px]', dimensionTheme(current.displayOrder).text)}
          >
            {current.score}
          </text>
          <text x="200" y="236" textAnchor="middle" className="fill-muted-foreground text-base">
            {shortAreaName(current.name)}
          </text>
        </>
      )}
    </svg>
  );
};
