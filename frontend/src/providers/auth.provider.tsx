"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import type { AuthJwtRes } from "@/types/auth.type";
import { api } from "@/services/axios";
import { Spinner } from "@/components/ui/spinner";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { accessToken, setUser, isHydrated } = useAuthStore();

  useEffect(() => {
    api
      .post<AuthJwtRes>("/auth/refresh-token")
      .then((res) => {
        if (!res.data.accessToken) {
          router.push("/auth/login");
        }
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
        router.push("/auth/login");
      });
  }, []);

  if (loading || !isHydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner className="size-6" />
      </div>
    );
  }

  if (!accessToken) return null;

  return <>{children}</>;
}
