import {
  loginService,
  findOtpEmail,
  verifyOtpService,
  logoutService,
  resetPasswordOtp,
  newPassword,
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

export function useResetPasswordOtp() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (email: string) => {
      return await resetPasswordOtp(email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
}

export function useNewPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (password: string) => {
      return await newPassword(password);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.auth });
    },
  });
}
