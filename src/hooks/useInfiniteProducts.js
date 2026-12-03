
import {
  useInfiniteQuery,
} from "@tanstack/react-query";

import { fetchProducts } from "../services/productApi";

const LIMIT = 12;

export function useInfiniteProducts(category = "") {
  const query = useInfiniteQuery({
    queryKey: ["infinite-products", category],

    queryFn: ({ pageParam }) =>
      fetchProducts({
        page: pageParam,
        limit: LIMIT,
        category,
      }),

    initialPageParam: 1,

    getNextPageParam: (lastPage, allPages) => {
      const loadedProducts = allPages.reduce(
        (total, page) => total + page.products.length,
        0
      );

      if (loadedProducts < lastPage.total) {
        return allPages.length + 1;
      }

      return undefined;
    },

    staleTime: 5 * 60 * 1000,
  });

  const products =
    query.data?.pages.flatMap((page) => page.products) || [];

  const total = query.data?.pages[0]?.total || 0;

  return {
    ...query,
    products,
    total,
    loadedCount: products.length,
    limit: LIMIT,
  };
}
