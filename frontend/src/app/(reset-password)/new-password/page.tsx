"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNewPassword } from "@/hooks/auth.hooks";
import { useRouter } from "next/navigation";
import { updatePasswordSchema } from "@/types/user.validation";

export default function Page() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const { mutateAsync: newPassword, isPending, isError } = useNewPassword();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setFieldErrors({ confirmPassword: "Password does not match." });
    }

    const result = updatePasswordSchema.safeParse({ password });
    if (!result.success) {
      setFieldErrors(
        result.error.flatten().fieldErrors as Record<string, string>,
      );
      return;
    }
    try {
      await newPassword(result.data.password);
      router.push("/");
    } catch (error) {}
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          {isError && (
            <p className="text-red-500 text-sm">
              Password cannot be the same as previous one.
            </p>
          )}
          <CardTitle>New Password</CardTitle>
          <CardDescription>
            Enter your new password below to change your password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />

                {fieldErrors.password && (
                  <p className="text-red-500">{fieldErrors.password}</p>
                )}
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                </div>
                <Input
                  id="confirmPassword"
                  type="password"
                  required
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {fieldErrors.confirmPassword && (
                  <p className="text-red-500">{fieldErrors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" className="w-full">
                {isPending ? "Loading..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
