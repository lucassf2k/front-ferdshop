import { queries } from '@/constants/queries';
import type { SearchOrdersInput } from '@/domain/use-case/search-orders';
import { unwrapResultOrThrow } from '@/helpers/unwrap-result-or-throw';
import { useBaseApiQuery } from '@/helpers/use-base-api-query';
import { searchOrdersService } from '@/services/search-orders';

export const useSearchOrdersQuery = (input: SearchOrdersInput) => {
  let filters: { id?: string; userId?: string; phone?: string } = {};
  switch (input.search) {
    case 'goid': {
      filters = { id: input.id };
      break;
    }
    case 'gouid': {
      filters = { userId: input.userId };
      break;
    }
    case 'goph': {
      filters = { phone: input.phone };
      break;
    }
  }
  return useBaseApiQuery({
    queryKey: queries.orderKeys.search(filters),
    service: () => unwrapResultOrThrow(searchOrdersService(input)),
  });
};
