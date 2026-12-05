import { useMutation } from '@apollo/client/react';
import { AssessmentTypeCode, DEFAULT_ASSESSMENT_TYPE } from '@/modules/assessment/constants';
import { ValidateCouponDoc } from '../graphql/validate-coupon.graphql';
import type { ValidateCouponInput } from '@/gql/graphql';

export const useValidateCoupon = () => {
  const [validateCouponMutation, { data, loading, error }] = useMutation(ValidateCouponDoc);

  const validateCoupon = async (
    code: string,
    assessmentType: AssessmentTypeCode = DEFAULT_ASSESSMENT_TYPE,
    forWorkbook = false
  ) => {
    const input: ValidateCouponInput = {
      code: code.trim().toUpperCase(),
      assessmentType,
      forWorkbook,
    };

    const result = await validateCouponMutation({
      variables: { input },
    });

    return result.data?.validateCoupon;
  };

  return {
    validateCoupon,
    data: data?.validateCoupon,
    loading,
    error,
  };
};
