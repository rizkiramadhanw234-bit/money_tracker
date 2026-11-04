"use client";

import { useResetPasswordOtp } from "@/hooks/auth.hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { FaArrowRightToBracket } from "react-icons/fa6";

export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { mutateAsync: resetPassword, isPending } = useResetPasswordOtp();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await resetPassword(email);
    router.push("/auth/verify-otp-change-password");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            Enter your email below to verify your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="pt-4">
              <Button type="submit" className="w-full">
                {isPending ? "Loading..." : " Confirm"}
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Link href="/auth/login" className="flex gap-2 items-center">
            <FaArrowRightToBracket /> Back to Login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
