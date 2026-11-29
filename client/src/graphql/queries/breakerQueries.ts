import { gql } from "@apollo/client";

export const GET_BREAKERS = gql`
  query GetBreakers {
    breakers {
      id
      breakerFamilyId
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