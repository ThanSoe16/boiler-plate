import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoginForm, UpdateUserForm } from "../types";
import authApiService from "./api";

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: LoginForm) => authApiService.login(data),
    onMutate: () => {
      console.log("mutate");
    },
    onError: () => {
      console.log("error");
    },
    onSuccess: () => {
      console.log("success");
    },
    onSettled: async (_, error) => {
      if (error) {
        console.log("error");
      } else {
        await queryClient.invalidateQueries({ queryKey: ["me"] });
      }
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserForm }) =>
      authApiService.updateUser(id, data),
    onSettled: async (_, error, variables) => {
      if (error) {
        console.log("error");
      } else {
        await queryClient.invalidateQueries({ queryKey: ["me"] });
        await queryClient.invalidateQueries({
          queryKey: ["user", variables.id],
        });
      }
    },
  });
};

export const useDeleteUser = () => {
  const QueryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => authApiService.deleteUser(id),
    onSuccess: () => {
      console.log("deleted successfully");
    },
    onSettled: async (_, error, variables) => {
      if (error) {
        console.log("error");
      } else {
        await QueryClient.invalidateQueries({ queryKey: ["me"] });
      }
    },
  });
};
