import {
  loginService,
  findOtpEmail,
  verifyOtpService,
  logoutService,
} from "@/services/auth.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AuthLoginReq,
  AuthVerifyOtpReq,
  AuthJwtRes,
} from "@/types/auth.type";
import { useAuthStore } from "@/stores/auth.store";

export const authKeys = {
  auth: ["auth"] as const,
};

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AuthLoginReq) => {
      return await loginService(data);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
}

export function useFindOtpEmail() {
  return useQuery({
    queryKey: authKeys.auth,
    queryFn: async () => {
      try {
        return await findOtpEmail();
      } catch (error) {
        return null;
      }
    },
  });
}

export function useVerifyOtp() {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: async (data: AuthVerifyOtpReq) => {
      return await verifyOtpService(data);
    },

    onSuccess: (data: AuthJwtRes) => {
      setUser(data);
      queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
}

export function useLogout() {
  const { setClear } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      return await logoutService();
    },
    onSuccess: () => {
      setClear();
    },
  });
}
