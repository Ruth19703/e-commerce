
import { useEffect } from "react";
import {
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import { fetchProducts } from "../services/productApi";

const LIMIT = 8;

export function useProducts(page = 1) {
  const queryClient = useQueryClient();

  // Fetch products using React Query
  const query = useQuery({
    queryKey: ["products", page],
    queryFn: () => fetchProducts({ page, limit: LIMIT }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });

  // Prefetch the next page
  useEffect(() => {
    const totalPages = Math.ceil((query.data?.total || 0) / LIMIT);

    if (query.data && page < totalPages) {
      queryClient.prefetchQuery({
        queryKey: ["products", page + 1],
        queryFn: () =>
          fetchProducts({ page: page + 1, limit: LIMIT }),
        staleTime: 5 * 60 * 1000,
      });
    }
  }, [query.data, page, queryClient]);

  return {
    ...query,
    products: query.data?.products || [],
    total: query.data?.total || 0,
    totalPages: Math.ceil((query.data?.total || 0) / LIMIT),
    currentPage: page,
  };
}
