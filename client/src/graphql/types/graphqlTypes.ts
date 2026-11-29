export interface GraphQLBreakerFamily {
  id: string;
  name: string;
  description: string | null;
  status: string;
}

export interface GraphQLBreakerFamilySummary {
  id: string;
  name: string;
}

export interface GraphQLBreaker {
  id: string;
  breakerFamilyId: string;
  catalogNumber: string;
  ampereRating: number;
  poles: number;
  voltageRating: number;
  interruptingRatingKa: number;
  status: string;

  family: GraphQLBreakerFamilySummary | null;
}

export interface GraphQLBreakerSummary {
  id: string;
  catalogNumber: string;
  ampereRating: number;
}

export interface GraphQLSelectivityRecord {
  id: string;
  upstreamBreakerId: string;
  downstreamBreakerId: string;
  voltage: number;
  selectivityKa: number;

  upstreamBreaker: GraphQLBreakerSummary | null;
  downstreamBreaker: GraphQLBreakerSummary | null;
}

export interface GetBreakerFamiliesData {
  breakerFamilies: GraphQLBreakerFamily[];
}

export interface GetBreakersData {
  breakers: GraphQLBreaker[];
}

export interface GetSelectivityRecordsData {
  selectivityRecords: GraphQLSelectivityRecord[];
}