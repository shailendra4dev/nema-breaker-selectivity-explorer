import {
  breakerFamilyService
} from '../services/breakerFamily.service.js';

import {
  getBreakerById,
  getBreakers,
} from '../services/breaker.service.js';

import {
  listSelectivityRecords,
} from '../services/selectivityRecord.service.js';
import { lookupSelectivity } from '../services/explorer.service.js';


type BreakerFamilyStatus = 'active' | 'inactive';

interface CreateBreakerFamilyInput {
  name: string;
  description: string;
  status: BreakerFamilyStatus;
}

interface UpdateBreakerFamilyInput {
  name?: string;
  description?: string;
  status?: BreakerFamilyStatus;
}

interface CreateBreakerFamilyArguments {
  input: CreateBreakerFamilyInput;
}

interface UpdateBreakerFamilyArguments {
  id: string;
  input: UpdateBreakerFamilyInput;
}

interface DeleteBreakerFamilyArguments {
  id: string;
}

interface IdArguments {
  id: string;
}

interface SelectivityLookupArguments {
  voltage: number;
  upstreamBreakerId: string;
  downstreamBreakerId: string;
}

export const resolvers = {
  Query: {
    breakerFamilies: () => {
      return breakerFamilyService.getAll();
    },

    breakerFamily: (
      _parent: unknown,
      argumentsValue: IdArguments,
    ) => {
      return breakerFamilyService.getById(argumentsValue.id);
    },

    breakers: () => {
      return getBreakers();
    },

    breaker: (
      _parent: unknown,
      argumentsValue: IdArguments,
    ) => {
      return getBreakerById(argumentsValue.id);
    },

    selectivityRecords: () => {
      return listSelectivityRecords();
    },

    selectivityLookup: (
      _parent: unknown,
      argumentsValue: SelectivityLookupArguments,
    ) => {
      return lookupSelectivity({
        voltage: argumentsValue.voltage,
        upstreamBreakerId: argumentsValue.upstreamBreakerId,
        downstreamBreakerId: argumentsValue.downstreamBreakerId,
      });
    },
  },

  Mutation: {
    createBreakerFamily: (
      _parent: unknown,
      argumentsValue: CreateBreakerFamilyArguments,
    ) => {
      return breakerFamilyService.create(
        argumentsValue.input,
      );
    },

    updateBreakerFamily: (
      _parent: unknown,
      argumentsValue: UpdateBreakerFamilyArguments,
    ) => {
      return breakerFamilyService.update(
        argumentsValue.id,
        argumentsValue.input as CreateBreakerFamilyInput,
      );
    },

    deleteBreakerFamily: (
      _parent: unknown,
      argumentsValue: DeleteBreakerFamilyArguments,
    ) => {
      breakerFamilyService.remove(argumentsValue.id);

      return {
        success: true,
        id: argumentsValue.id,
        message:
          'Breaker family deleted successfully.',
      };
    },
  },

  Breaker: {
    breakerFamily: (
      parent: {
        breakerFamilyId: string;
      },
    ) => {
      return breakerFamilyService.getById(
        parent.breakerFamilyId,
      );
    },
  },

  SelectivityRecord: {
    upstreamBreaker: (
      parent: {
        upstreamBreakerId: string;
      },
    ) => {
      return getBreakerById(
        parent.upstreamBreakerId,
      );
    },

    downstreamBreaker: (
      parent: {
        downstreamBreakerId: string;
      },
    ) => {
      return getBreakerById(
        parent.downstreamBreakerId,
      );
    },
  },
};