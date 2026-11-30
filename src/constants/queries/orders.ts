export const orderKeys = {
  all: ['orders'] as const,
  pagination: (page: string, perPage: string) =>
    [...orderKeys.all, page, perPage] as const,
  getOfId: (id: string) => [...orderKeys.all, id] as const,
  search: (filters: { id?: string; userId?: string; phone?: string }) =>
    [...orderKeys.all, filters] as const,
} as const;
