
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addProduct,
  deleteProduct,
} from "../services/productApi";

export function useProductMutations() {
  const queryClient = useQueryClient();

  // ADD PRODUCT
  const addMutation = useMutation({
    mutationFn: addProduct,

    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({
        queryKey: ["products"],
      });

      const previousProducts = queryClient.getQueriesData({
        queryKey: ["products"],
      });

      // Optimistically update the first page
      queryClient.setQueryData(["products", 1], (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          products: [
            {
              ...newProduct,
              id: `temp-${Date.now()}`,
            },
            ...oldData.products,
          ].slice(0, 8),
          total: oldData.total + 1,
        };
      });

      return { previousProducts };
    },

    onError: (_error, _newProduct, context) => {
      context?.previousProducts?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  // DELETE PRODUCT
  const deleteMutation = useMutation({
    mutationFn: deleteProduct,

    onMutate: async (productId) => {
      await queryClient.cancelQueries({
        queryKey: ["products"],
      });

      const previousProducts = queryClient.getQueriesData({
        queryKey: ["products"],
      });

      // Optimistically remove the product
      queryClient.setQueriesData(
        { queryKey: ["products"] },
        (oldData) => {
          if (!oldData) return oldData;

          const productExists = oldData.products.some(
            (product) => product.id === productId
          );

          if (!productExists) return oldData;

          return {
            ...oldData,
            products: oldData.products.filter(
              (product) => product.id !== productId
            ),
            total: Math.max(0, oldData.total - 1),
          };
        }
      );

      return { previousProducts };
    },

    onError: (_error, _productId, context) => {
      context?.previousProducts?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return {
    addProduct: addMutation.mutate,
    deleteProduct: deleteMutation.mutate,
    isAdding: addMutation.isPending,
    isDeleting: deleteMutation.isPending,
    addError: addMutation.error,
    deleteError: deleteMutation.error,
  };
}
