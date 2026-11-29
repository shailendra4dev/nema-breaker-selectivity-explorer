export type BreakerFamilyStatus =
  | 'active'
  | 'inactive';

export interface BreakerFamily {
  id: string;
  name: string;
  description: string;
  status: BreakerFamilyStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Breaker {
  id: string;
  breakerFamilyId: string;
  catalogNumber: string;
  ampereRating: number;
  voltageRating: number;
  interruptingRatingKa: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  breakerFamily: BreakerFamily | null;
}

export interface SelectivityRecord {
  id: string;
  upstreamBreakerId: string;
  downstreamBreakerId: string;
  voltage: number;
  selectivityKa: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
  upstreamBreaker: Breaker | null;
  downstreamBreaker: Breaker | null;
}

export interface SelectivityLookupResult {
  voltage: number;
  selectivityKa: number;
  upstreamBreaker: Breaker;
  downstreamBreaker: Breaker;
}

export interface GetBreakerFamiliesData {
  breakerFamilies: BreakerFamily[];
}

export interface GetBreakersData {
  breakers: Breaker[];
}

export interface GetSelectivityRecordsData {
  selectivityRecords: SelectivityRecord[];
}

export interface CreateBreakerFamilyInput {
  name: string;
  description: string;
  status: BreakerFamilyStatus;
}

export interface UpdateBreakerFamilyInput {
  name?: string;
  description?: string;
  status?: BreakerFamilyStatus;
}

export interface CreateBreakerFamilyData {
  createBreakerFamily: BreakerFamily;
}

export interface CreateBreakerFamilyVariables {
  input: CreateBreakerFamilyInput;
}

export interface UpdateBreakerFamilyData {
  updateBreakerFamily: BreakerFamily;
}

export interface UpdateBreakerFamilyVariables {
  id: string;
  input: UpdateBreakerFamilyInput;
}

export interface DeleteBreakerFamilyPayload {
  success: boolean;
  id: string;
  message: string;
}

export interface DeleteBreakerFamilyData {
  deleteBreakerFamily:
    DeleteBreakerFamilyPayload;
}

export interface DeleteBreakerFamilyVariables {
  id: string;
}