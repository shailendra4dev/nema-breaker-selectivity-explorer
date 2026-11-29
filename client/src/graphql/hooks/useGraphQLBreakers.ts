import { useQuery } from "@apollo/client/react";

import { GET_BREAKERS } from "../queries/breakerQueries";
import type { GetBreakersData } from "../types/graphqlTypes";

export function useGraphQLBreakers() {
  return useQuery<GetBreakersData>(GET_BREAKERS);
}