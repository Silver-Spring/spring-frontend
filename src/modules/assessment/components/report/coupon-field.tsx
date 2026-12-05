'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import type { AssessmentTypeCode } from '@/modules/assessment/constants';
import { useValidateCoupon } from '@/modules/payment/hooks';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { formatReportPrice } from './report-theme';

export interface AppliedCoupon {
  code: string;
  finalAmount: number;
  discountAmount: number;
}

interface CouponFieldProps {
  assessmentType: AssessmentTypeCode;
  applied: AppliedCoupon | null;
  onChange: (applied: AppliedCoupon | null) => void;
}

export const CouponField = ({ assessmentType, applied, onChange }: CouponFieldProps) => {
  const [code, setCode] = useState(applied?.code ?? '');
  const [error, setError] = useState<string | null>(null);
  const { validateCoupon, loading } = useValidateCoupon();

  const handleCodeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCode(event.target.value.toUpperCase());
    setError(null);
    if (applied) onChange(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;

    setError(null);
    try {
      const result = await validateCoupon(trimmed, assessmentType);
      if (!result?.valid) {
        setError(result?.message || 'Invalid coupon code');
        onChange(null);
        return;
      }
      onChange({
        code: trimmed,
        finalAmount: result.finalAmount,
        discountAmount: result.discountAmount,
      });
    } catch {
      setError('We could not check that code. Please try again.');
      onChange(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor="coupon" className="font-medium">
        Coupon code <span className="font-normal text-muted-foreground">(optional)</span>
      </label>
      <div className="flex gap-2">
        <Input
          id="coupon"
          autoComplete="off"
          placeholder="e.g. SPRING10"
          value={code}
          onChange={handleCodeChange}
          disabled={loading}
          aria-invalid={Boolean(error)}
          className="h-12 min-w-0 flex-1 font-mono uppercase"
        />
        <Button type="submit" variant="outline" className="h-12 px-5" disabled={loading || !code.trim()}>
          {loading ? <Spinner className="size-4" /> : 'Apply'}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {applied && (
        <p role="status" className="text-sm text-primary">
          {applied.code} applied. You save {formatReportPrice(applied.discountAmount)}.
        </p>
      )}
    </form>
  );
};
