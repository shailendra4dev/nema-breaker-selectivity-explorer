import { gql } from '@apollo/client';

export const GET_BREAKER_FAMILIES = gql`
  query GetBreakerFamilies {
    breakerFamilies {
      id
      name
      description
      status
      createdAt
      updatedAt
    }
  }
`;