import { create } from "zustand";
import type { UserType } from "@/types/user.type";
import type { AuthJwtRes } from "@/types/auth.type";

interface AuthStoreType {
  accessToken: string | null;
  user: UserType | null;
  isHydrated: boolean;
  loading: boolean;

  setUser: (user: AuthJwtRes | null) => void;
  setClear: () => void;
}

export const useAuthStore = create<AuthStoreType>((set) => ({
  accessToken: null,
  user: null,
  isHydrated: false,
  loading: true,

  setUser(user) {
    set({
      accessToken: user?.accessToken,
      user: user?.data,
      isHydrated: true,
      loading: false,
    });
  },

  setClear() {
    set({
      accessToken: null,
      user: null,
      isHydrated: false,
      loading: false,
    });
  },
}));
