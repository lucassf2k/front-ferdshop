import type { AppError } from '@/domain/shared/api-error';
import type { Result } from '@/domain/shared/result';
import type { OrderModelWithProducts } from '../model/order';

export type SearchOrdersInput =
  | { search: 'goid'; id: string }
  | { search: 'gouid'; userId: string }
  | { search: 'goph'; phone: string };

export type SearchOrdersOutput =
  | OrderModelWithProducts
  | OrderModelWithProducts[];

export type SearchOrders = (
  input: SearchOrdersInput,
) => Promise<Result<AppError, SearchOrdersOutput>>;
