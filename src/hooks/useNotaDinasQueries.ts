import { useQuery } from '@tanstack/react-query';
import { notaDinasService } from '../services/nota-dinas.service';
import type { NotaDinasQueryParams } from '../types/nota-dinas.types';

export const notaDinasKeys = {
  all: ['nota-dinas'] as const,
  list: (params: NotaDinasQueryParams) =>
    [...notaDinasKeys.all, 'list', params] as const,
};

export function useNotaDinasListQuery(params: NotaDinasQueryParams) {
  return useQuery({
    queryKey: notaDinasKeys.list(params),
    queryFn: () => notaDinasService.getList(params),
  });
}
