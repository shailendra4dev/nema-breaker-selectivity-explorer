import { gql } from "@apollo/client";

export const GET_BREAKERS = gql`
  query GetBreakers {
    breakers {
      id
      familyId
      catalogNumber
      ampereRating
      poles
      voltageRating
      interruptingRatingKa
      status

      family {
        id
        name
      }
    }
  }
`;