import { useState } from 'react';
import type { InitiatePaymentOptions } from '../types';
import { useCreatePaymentOrder } from './use-create-payment-order';

export const usePayment = () => {
  const [isPaymentInProgress, setIsPaymentInProgress] = useState(false);
  const { createPaymentOrder, isProcessing } = useCreatePaymentOrder();

  const initiatePayment = async (options: InitiatePaymentOptions) => {
    setIsPaymentInProgress(true);

    await createPaymentOrder({
      ...options,
      onSuccess: () => {
        setIsPaymentInProgress(false);
        options.onSuccess();
      },
      onFailure: (error) => {
        setIsPaymentInProgress(false);
        options.onFailure?.(error);
      },
    });
  };

  return {
    initiatePayment,
    isProcessing,
    isPaymentInProgress,
  };
};
