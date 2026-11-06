"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import type { AuthVerifyOtpReq } from "@/types/auth.type";
import { useFindOtpEmail } from "@/hooks/auth.hooks";
import { useVerifyOtp } from "@/hooks/auth.hooks";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";
import { AxiosError } from "axios";

export default function Verify() {
  const router = useRouter();
  const { data: email, isLoading } = useFindOtpEmail();

  useEffect(() => {
    if (email === null) {
      router.push("/auth/login");
    }
  }, []);

  const [form, setForm] = useState<AuthVerifyOtpReq>({
    email: "",
    otp: "",
  });

  useEffect(() => {
    if (email !== null) {
      setForm((prev) => ({
        ...prev,
        email: email ?? "",
      }));
    }
  }, [email]);

  const { mutateAsync: verify, isPending } = useVerifyOtp();
  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await verify(form);
      router.replace("/new-password");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setFieldError(err.response?.data.message ?? "Something went wrong");
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }

  if (!email) return null;

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex flex-col items-center justify-center">
          {fieldError && <p className="text-sm text-red-500">{fieldError}</p>}
          <CardTitle>Verify Your Email</CardTitle>
          <CardDescription>
            <p>We've sent a 6-digit OTP code to </p>
            <p>{email}</p>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6 items-center">
              <InputOTP
                maxLength={6}
                value={form.otp}
                onChange={(value) => {
                  setForm((prev) => ({ ...prev, otp: value }));
                }}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <div className="pt-4 flex flex-col gap-2 items-center">
              <Button type="submit" className="w-full">
                {isPending ? "Loading..." : "Verify"}
              </Button>

              <div className="flex items-center">
                <Link
                  href="/auth/login"
                  className="w-full text-sm cursor-pointer"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
