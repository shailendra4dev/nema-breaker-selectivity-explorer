export const typeDefs = `#graphql
  enum BreakerFamilyStatus {
    active
    inactive
  }

  type BreakerFamily {
    id: ID!
    name: String!
    description: String!
    status: BreakerFamilyStatus!
    createdAt: String!
    updatedAt: String!
  }

  type Breaker {
    id: ID!
    breakerFamilyId: ID!
    catalogNumber: String!
    ampereRating: Int!
    voltageRating: Int!
    interruptingRatingKa: Int!
    status: String!
    createdAt: String!
    updatedAt: String!
    breakerFamily: BreakerFamily
  }

  type SelectivityRecord {
    id: ID!
    upstreamBreakerId: ID!
    downstreamBreakerId: ID!
    voltage: Int!
    selectivityKa: Int!
    notes: String!
    createdAt: String!
    updatedAt: String!
    upstreamBreaker: Breaker
    downstreamBreaker: Breaker
  }

  type SelectivityLookupResult {
    voltage: Int!
    selectivityKa: Int!
    upstreamBreaker: Breaker!
    downstreamBreaker: Breaker!
  }

  input CreateBreakerFamilyInput {
    name: String!
    description: String!
    status: BreakerFamilyStatus!
  }

  input UpdateBreakerFamilyInput {
    name: String
    description: String
    status: BreakerFamilyStatus
  }

  type DeleteBreakerFamilyPayload {
    success: Boolean!
    id: ID!
    message: String!
  }

  type Query {
    breakerFamilies: [BreakerFamily!]!

    breakerFamily(
      id: ID!
    ): BreakerFamily

    breakers: [Breaker!]!

    breaker(
      id: ID!
    ): Breaker

    selectivityRecords: [SelectivityRecord!]!

    selectivityLookup(
      voltage: Int!
      upstreamBreakerId: ID!
      downstreamBreakerId: ID!
    ): SelectivityLookupResult
  }

  type Mutation {
    createBreakerFamily(
      input: CreateBreakerFamilyInput!
    ): BreakerFamily!

    updateBreakerFamily(
      id: ID!
      input: UpdateBreakerFamilyInput!
    ): BreakerFamily!

    deleteBreakerFamily(
      id: ID!
    ): DeleteBreakerFamilyPayload!
  }
`;