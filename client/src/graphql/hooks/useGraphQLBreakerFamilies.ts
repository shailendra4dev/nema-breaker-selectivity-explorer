import { useQuery } from "@apollo/client/react";

import { GET_BREAKER_FAMILIES } from "../queries/breakerFamilyQueries";
import type { GetBreakerFamiliesData } from "../types/graphqlTypes";

export function useGraphQLBreakerFamilies() {
  return useQuery<GetBreakerFamiliesData>(GET_BREAKER_FAMILIES);
}