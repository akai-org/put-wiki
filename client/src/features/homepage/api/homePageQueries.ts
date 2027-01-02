import { queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';

import { HomePageQueryKeys } from './queryKeys';
import { HomePageSchema } from '../schemas/homePageSchema';
import type { HomePage } from '../schemas/homePageSchema';

async function getHomePage(): Promise<HomePage> {
  const response = await api.get(`/homepage`);
  return HomePageSchema.parse(response.data);
}

const homePageQueries = {
  page: () =>
    queryOptions({
      queryKey: HomePageQueryKeys.all,
      queryFn: () => getHomePage(),
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
};

export { homePageQueries };
