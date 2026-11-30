
import { useEffect } from "react";
import {
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import {
  fetchProducts,
  fetchCategories,
} from "../services/productApi";

const LIMIT = 8;

export function useProducts(page = 1, category = "") {
  const queryClient = useQueryClient();

  // Fetch product categories
  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000,
  });

  // Fetch products, optionally filtered by category
  const query = useQuery({
    queryKey: ["products", category, page],
    queryFn: () => fetchProducts({
      page,
      limit: LIMIT,
      category,
    }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });

  // Prefetch the next page
  useEffect(() => {
    const totalPages = Math.ceil(
      (query.data?.total || 0) / LIMIT
    );

    if (query.data && page < totalPages) {
      queryClient.prefetchQuery({
        queryKey: ["products", category, page + 1],
        queryFn: () =>
          fetchProducts({
            page: page + 1,
            limit: LIMIT,
            category,
          }),
        staleTime: 5 * 60 * 1000,
      });
    }
  }, [query.data, page, category, queryClient]);

  return {
    ...query,
    products: query.data?.products || [],
    total: query.data?.total || 0,
    totalPages: Math.ceil(
      (query.data?.total || 0) / LIMIT
    ),
    currentPage: page,

    categories: categoriesQuery.data || [],
    categoriesLoading: categoriesQuery.isPending,
    categoriesError: categoriesQuery.error,
  };
}
