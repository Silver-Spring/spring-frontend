import { graphql } from '@/gql';

const CompleteAssessmentDoc = graphql(`
  mutation CompleteAssessment($sessionId: UUID!) {
    completeAssessment(input: { sessionId: $sessionId }) {
      resultId
      success
      message
      coupleComplete
      waitingForPartner
    }
  }
`);

export { CompleteAssessmentDoc };
