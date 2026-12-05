'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { usePayment } from '@/modules/payment/hooks';
import type { RazorpayErrorResponse } from '@/modules/payment/types';
import { isAlreadyUnlockedError } from '@/modules/payment/utils';
import { Check, Lock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { CouponField, type AppliedCoupon } from './coupon-field';
import { formatReportPrice, type Report } from './report-theme';

const INCLUDES = [
  'What each of your five scores means for you',
  'How you compare with others who have taken the assessment',
  'Your five-dimension profile chart',
  'Your five recommended actions',
  'A PDF report to download and keep',
];

interface UnlockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  report: Report;
  onUnlocked: () => void;
  /** The result turned out to be open already, so nothing was bought. */
  onAlreadyUnlocked: () => void;
}

export const UnlockDialog = ({ open, onOpenChange, report, onUnlocked, onAlreadyUnlocked }: UnlockDialogProps) => {
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const { initiatePayment, isProcessing } = usePayment();
  const total = coupon?.finalAmount ?? report.priceAmount;

  const handlePaymentFailure = (error: RazorpayErrorResponse | Error) => {
    if (error instanceof Error) {
      if (isAlreadyUnlockedError(error)) {
        onAlreadyUnlocked();
        return;
      }
      toast.error('Payment failed. Please try again.', { id: 'payment-error' });
      return;
    }
    if (error.error?.reason === 'user_cancelled') return;
    toast.error('Payment failed. Please try again.', { id: 'payment-error' });
  };

  const handlePayClick = async () => {
    // Close first so the dialog's focus trap does not block the Razorpay window
    onOpenChange(false);
    await initiatePayment({
      resultId: report.resultId,
      couponCode: coupon?.code,
      assessmentType: report.assessmentTypeCode,
      onSuccess: onUnlocked,
      onFailure: handlePaymentFailure,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-6 overflow-y-auto sm:max-w-[520px] sm:p-8">
        <DialogHeader className="gap-1.5 pr-8 text-left">
          <DialogTitle className="text-[22px] font-bold leading-[30px] tracking-[-0.02em]">
            Unlock your full {report.assessmentTypeCode.toUpperCase()} report
          </DialogTitle>
          <DialogDescription className="text-base">
            Your answers are saved. Pay once and your results page opens up straight away.
          </DialogDescription>
        </DialogHeader>

        <ul className="flex flex-col gap-3">
          {INCLUDES.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <CouponField assessmentType={report.assessmentTypeCode} applied={coupon} onChange={setCoupon} />

        <div className="flex items-baseline justify-between border-t border-border pt-5 tabular-nums">
          <span className="font-semibold">Total</span>
          <span className="text-[28px] font-bold leading-9">{formatReportPrice(total)}</span>
        </div>

        <div className="flex flex-col gap-2.5">
          <Button className="min-h-[52px] gap-2.5 text-[17px] font-semibold" onClick={handlePayClick} disabled={isProcessing}>
            {isProcessing ? <Spinner className="size-4" /> : <Lock aria-hidden="true" className="size-[18px]" />}
            {total === 0 ? 'Unlock for free' : `Pay ${formatReportPrice(total)} and unlock`}
          </Button>
          <span className="text-center text-sm text-muted-foreground">
            One-time payment through Razorpay. No subscription or hidden fees.
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
};
