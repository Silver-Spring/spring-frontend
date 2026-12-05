import { useQuery } from '@apollo/client/react';
import { ResultReportDoc } from '../graphql';

export const useResultReport = (resultId: string) => {
  const { data, loading, error, refetch } = useQuery(ResultReportDoc, {
    variables: { resultId },
    skip: !resultId,
    fetchPolicy: 'cache-and-network',
  });

  return {
    report: data?.resultReport ?? null,
    loading,
    error,
    refetch,
  };
};
