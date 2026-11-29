import { gql } from "@apollo/client";

export const GET_SELECTIVITY_RECORDS = gql`
  query GetSelectivityRecords {
    selectivityRecords {
      id
      upstreamBreakerId
      downstreamBreakerId
      voltage
      selectivityKa

      upstreamBreaker {
        id
        catalogNumber
        ampereRating
      }

      downstreamBreaker {
        id
        catalogNumber
        ampereRating
      }
    }
  }
`;