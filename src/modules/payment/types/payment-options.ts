import type { AssessmentTypeCode } from '@/modules/assessment/constants';
import type { RazorpayErrorResponse } from './razorpay';

export interface InitiatePaymentOptions {
  /** The completed result this payment unlocks. */
  resultId: string;
  couponCode?: string;
  assessmentType?: AssessmentTypeCode;
  onSuccess: () => void;
  onFailure?: (error: RazorpayErrorResponse | Error) => void;
}
