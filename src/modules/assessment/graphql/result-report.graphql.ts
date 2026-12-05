import { graphql } from '@/gql';

const ResultReportDoc = graphql(`
  query ResultReport($resultId: UUID!) {
    resultReport(resultId: $resultId) {
      resultId
      isUnlocked
      assessmentTypeCode
      assessmentTypeName
      userFirstName
      totalScore
      maxScore
      stageLabel
      completedAt
      priceAmount
      previewParagraphs
      areasSummary
      compareTeaser
      areas {
        sectionType
        name
        color
        displayOrder
      }
      full {
        paragraphs
        standingSentence
        keyMindset
        compareSummary
        cohortLabel
        actions
        sections {
          sectionType
          name
          color
          subtitle
          displayOrder
          score
          maxScore
          label
          narrative
          average
          gapSentence
        }
      }
    }
  }
`);

export { ResultReportDoc };
