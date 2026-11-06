import type { UserReq } from "@/types/user.type";
import {
  createUser,
  addBalance,
  resetBalance,
  deleteUser,
  getUser,
  updateName,
  updatePassword,
} from "@/services/user.service";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

export const userKeys = {
  user: ["users"] as const,
};

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: UserReq) => {
      return await createUser(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useGetUser() {
  return useQuery({
    queryKey: userKeys.user,
    queryFn: async () => {
      return await getUser();
    },
  });
}

export function useAddBalance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (balance: number) => {
      return await addBalance(balance);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useResetBalance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (balance: number) => {
      return await resetBalance(balance);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useUpdateName() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      return await updateName(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}

export function useUpdatePassword() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (password: string) => {
      return await updatePassword(password);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}
export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      return await deleteUser();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.user });
    },
  });
}
