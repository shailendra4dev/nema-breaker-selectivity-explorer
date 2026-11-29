import { useQuery } from "@apollo/client/react";

import { GET_SELECTIVITY_RECORDS } from "../queries/selectivityRecordQueries";
import type { GetSelectivityRecordsData } from "../types/graphqlTypes";

export function useGraphQLSelectivityRecords() {
  return useQuery<GetSelectivityRecordsData>(GET_SELECTIVITY_RECORDS);
}