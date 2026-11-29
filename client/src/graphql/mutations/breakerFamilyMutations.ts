import { gql } from '@apollo/client';

export const CREATE_BREAKER_FAMILY = gql`
  mutation CreateBreakerFamily(
    $input: CreateBreakerFamilyInput!
  ) {
    createBreakerFamily(input: $input) {
      id
      name
      description
      status
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_BREAKER_FAMILY = gql`
  mutation UpdateBreakerFamily(
    $id: ID!
    $input: UpdateBreakerFamilyInput!
  ) {
    updateBreakerFamily(
      id: $id
      input: $input
    ) {
      id
      name
      description
      status
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_BREAKER_FAMILY = gql`
  mutation DeleteBreakerFamily($id: ID!) {
    deleteBreakerFamily(id: $id) {
      success
      id
      message
    }
  }
`;