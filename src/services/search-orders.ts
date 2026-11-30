import { api, type BaseApiSchema } from '@/api';
import type {
  SearchOrders,
  SearchOrdersOutput,
} from '@/domain/use-case/search-orders';
import { unwrapResultBaseAPi } from '@/helpers/unwrap-result-base-api';

export const searchOrdersService: SearchOrders = async (input) => {
  const params = new URLSearchParams();
  switch (input.search) {
    case 'goid': {
      params.set('search', input.search);
      params.set('id', input.id);
      break;
    }
    case 'gouid': {
      params.set('search', input.search);
      params.set('userId', input.userId);
      break;
    }
    case 'goph': {
      params.set('search', input.search);
      params.set('phone', input.phone);
      break;
    }
  }

  const response = await api.get<BaseApiSchema<SearchOrdersOutput>>(
    `orders/search?${params.toString()}`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
  return unwrapResultBaseAPi(response);
};
