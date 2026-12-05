import { useMutation } from '@apollo/client/react';
import { VerifyPaymentDoc } from '../graphql';

export const useVerifyPayment = () => {
  // The caller reports failures: money may already have been taken
  const [verifyPaymentMutation, { data, loading, error }] = useMutation(VerifyPaymentDoc);

  const verifyPayment = async (
    orderId: string,
    paymentId: string,
    signature: string
  ) => {
    const result = await verifyPaymentMutation({
      variables: {
        orderId,
        paymentId,
        signature,
      },
    });

    return {
      success: result.data?.verifyPayment?.success || false,
      paymentId: result.data?.verifyPayment?.paymentId || null,
      message: result.data?.verifyPayment?.message || null,
    };
  };

  return {
    verifyPayment,
    loading,
    error,
    data,
  };
};
