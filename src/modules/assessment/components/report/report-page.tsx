'use client';

import { ProtectedLayout } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useDownloadReport, useResultReport } from '@/modules/assessment/hooks';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import posthog from 'posthog-js';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { LockedReport } from './locked-report';
import { ReportNav } from './report-nav';
import { UnlockDialog } from './unlock-dialog';
import { UnlockedReport } from './unlocked-report';

type UnlockLocation = 'nav' | 'footer';

const ReportContent = ({ resultId }: { resultId: string }) => {
  const isAdminView = useSearchParams().get('from') === 'admin';
  const { report, loading, error, refetch } = useResultReport(resultId);
  const { downloadReport, isDownloading } = useDownloadReport();
  const trackedResultId = useRef<string | null>(null);
  const [isUnlockOpen, setIsUnlockOpen] = useState(false);

  const backPath = isAdminView ? '/admin/assessment' : '/assessment';
  const backLabel = isAdminView ? 'Back to Admin Dashboard' : 'Back to Dashboard';
  const isLocked = Boolean(report && !report.full);

  useEffect(() => {
    if (!isLocked || trackedResultId.current === resultId) return;
    trackedResultId.current = resultId;
    posthog.capture('result_locked_viewed', { result_id: resultId });
  }, [isLocked, resultId]);

  const handleUnlock = useCallback(
    (location: UnlockLocation) => {
      posthog.capture('unlock_clicked', { result_id: resultId, location });
      setIsUnlockOpen(true);
    },
    [resultId]
  );

  const handleNavUnlockClick = useCallback(() => handleUnlock('nav'), [handleUnlock]);
  const handleFooterUnlockClick = useCallback(() => handleUnlock('footer'), [handleUnlock]);
  const handleRetry = useCallback(() => void refetch(), [refetch]);
  const handleDownloadClick = useCallback(() => {
    posthog.capture('report_downloaded', {
      result_id: resultId,
      total_readiness_index: report?.totalScore,
    });
    void downloadReport({ resultId });
  }, [downloadReport, report, resultId]);

  const handleUnlocked = useCallback(() => {
    posthog.capture('report_unlocked', { result_id: resultId });
    toast.success('Your report is unlocked.');
    void refetch();
  }, [refetch, resultId]);

  const handleAlreadyUnlocked = useCallback(() => {
    toast.info('This report is already unlocked.');
    void refetch();
  }, [refetch]);

  if (!report && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!report) {
    const isNotFound = !error || error.message.includes('Result not found');
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-bold">
          {isNotFound ? 'Result not found' : 'We could not load your result'}
        </h1>
        <p className="max-w-md text-muted-foreground">
          {isNotFound
            ? 'There is no result here for your account.'
            : 'Please check your connection and try again.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {!isNotFound && <Button onClick={handleRetry}>Try again</Button>}
          <Button asChild variant="outline">
            <Link href={backPath}>{backLabel}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-4 sm:px-8">
      <Link
        href={backPath}
        className="inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" />
        {backLabel}
      </Link>
      <div className="flex flex-col gap-x-16 gap-y-10 pt-8 lg:flex-row lg:items-start">
        <ReportNav
          report={report}
          onUnlockClick={handleNavUnlockClick}
          onDownloadClick={handleDownloadClick}
          isDownloading={isDownloading}
        />
        {report.full ? (
          <UnlockedReport
            report={report}
            onDownloadClick={handleDownloadClick}
            isDownloading={isDownloading}
          />
        ) : (
          <LockedReport report={report} onUnlockClick={handleFooterUnlockClick} />
        )}
      </div>
      <UnlockDialog
        open={isUnlockOpen}
        onOpenChange={setIsUnlockOpen}
        report={report}
        onUnlocked={handleUnlocked}
        onAlreadyUnlocked={handleAlreadyUnlocked}
      />
    </div>
  );
};

export const ReportPage = ({ resultId }: { resultId: string }) => (
  <ProtectedLayout>
    <ReportContent resultId={resultId} />
  </ProtectedLayout>
);
