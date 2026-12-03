
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  addProduct as addProductApi,
  deleteProduct as deleteProductApi,
} from "../services/productApi";

export function useProductMutations() {
  const queryClient = useQueryClient();

  // Add product
  const addMutation = useMutation({
    mutationFn: addProductApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  // Delete product
  const deleteMutation = useMutation({
    mutationFn: deleteProductApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return {
    addProduct: addMutation.mutate,
    isAdding: addMutation.isPending,
    addError: addMutation.error,

    deleteProduct: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
    deleteError: deleteMutation.error,
  };
}
