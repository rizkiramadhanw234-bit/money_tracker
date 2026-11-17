"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import type { AuthJwtRes } from "@/types/auth.type";
import { api } from "@/services/axios";
import { authClient } from "@/lib/better.auth";
import { Spinner } from "@/components/ui/spinner";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { user, setUser, isHydrated } = useAuthStore();

  useEffect(() => {
    (async () => {
      try {
        // login Google (cookie session Better Auth)
        const { data: session } = await authClient.getSession();
        if (session?.user) {
          setUser({
            accessToken: null,
            data: session.user,
          } as unknown as AuthJwtRes);
          return;
        }

        // login email (JWT + refresh token)
        const res = await api.post<AuthJwtRes>("/auth/refresh-token");
        if (!res.data.accessToken) throw new Error("no token");
        setUser(res.data);
      } catch {
        setUser(null);
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading || !isHydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner className="size-6" />
      </div>
    );
  }

  if (!user) return null;

  return <>{children}</>;
}
