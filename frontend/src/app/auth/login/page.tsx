"use client";

import type { AuthLoginReq, AuthJwtRes } from "@/types/auth.type";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { useLogin } from "@/hooks/auth.hooks";
import { useRouter } from "next/navigation";
import { api } from "@/services/axios";
import { FaArrowRightToBracket } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { IoWallet } from "react-icons/io5";
import Link from "next/link";
import { AxiosError } from "axios";
import { authClient } from "@/lib/better.auth";
import { FaGoogle } from "react-icons/fa";

export default function Login() {
  const router = useRouter();
  const { user, setUser, loading } = useAuthStore();
  const [form, setForm] = useState<AuthLoginReq>({
    email: "",
    password: "",
  });

  const { mutateAsync: login, isPending } = useLogin();
  const [fieldError, setFieldError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(form);
      router.push("/verify-otp-login");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setFieldError(err.response?.data.message ?? "Something went wrong");
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const { data: session } = await authClient.getSession();
        if (session?.user) {
          router.push("/");
          setUser({ data: session.user } as unknown as AuthJwtRes);
          return;
        }

        const res = await api.post<AuthJwtRes>("/auth/refresh-token");
        if (res.data.accessToken !== null) {
          router.push("/");
        }
        setUser(res.data);
      } catch (error) {
        setUser(null);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <div className="px-4 flex flex-col items-center justify-center pb-2">
          <div className="p-1 w-13 h-13 rounded-md bg-gray-500 flex items-center justify-center">
            <IoWallet className="text-4xl text-white" />
          </div>
          <p className="font-bold text-2xl">Welcome Back!</p>
        </div>
        <CardHeader>
          {fieldError && <p className="text-sm text-red-500">{fieldError}</p>}
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction>
            <Button variant="link" onClick={() => router.push("/auth/sign-up")}>
              Sign Up
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="/auth/reset-password"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-2">
              <Button type="submit" className="w-full">
                {isPending ? (
                  "Loading..."
                ) : (
                  <>
                    Login <FaArrowRightToBracket />
                  </>
                )}
              </Button>

              <Button
                className="w-full"
                variant="outline"
                onClick={async () =>
                  await authClient.signIn.social({
                    provider: "google",
                    callbackURL: process.env.NEXT_PUBLIC_CALLBACK_URL,
                  })
                }
              >
                <FaGoogle /> Continue with google
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
