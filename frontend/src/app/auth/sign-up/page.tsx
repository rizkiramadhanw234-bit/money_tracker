"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserReq } from "@/types/user.type";
import { useState } from "react";
import { useCreateUser } from "@/hooks/user.hook";
import { useRouter } from "next/navigation";
import { createUserSchema } from "@/types/user.validation";
import { LuUserRoundPlus } from "react-icons/lu";
import Link from "next/link";
import { FaArrowRightToBracket } from "react-icons/fa6";
import { AxiosError } from "axios";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState<UserReq>({
    name: "",
    email: "",
    password: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const { mutateAsync: createUser, isPending } = useCreateUser();
  const [errorSignUp, setErrorSignUp] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.password !== confirmPassword) {
      setFieldErrors({ confirmPassword: "Password does not match." });
    }

    const result = createUserSchema.safeParse(form);
    if (!result.success) {
      setFieldErrors(
        result.error.flatten().fieldErrors as Record<string, string>,
      );
      return;
    }
    try {
      await createUser(result.data);
      router.push("/auth/login");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setErrorSignUp(err.response?.data.message ?? "Something went wrong");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex flex-col items-center">
          <LuUserRoundPlus className="text-4xl" />
          <CardTitle>Create new account</CardTitle>
          <CardDescription>
            Enter your data below to create to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John De"
                  required
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />

                {fieldErrors.name && (
                  <p className="text-red-500">{fieldErrors.name}</p>
                )}
              </div>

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
                {fieldErrors.email && (
                  <p className="text-red-500">{fieldErrors.email}</p>
                )}
                {errorSignUp && (
                  <p className="text-red-500 text-sm">{errorSignUp}</p>
                )}
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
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
                {isPending ? (
                  "Loading..."
                ) : (
                  <>
                    Sign up <FaArrowRightToBracket className="text-sm" />
                  </>
                )}
              </Button>
            </div>
          </form>

          <CardFooter className="flex gap-2 items-center justify-center">
            <p className="text-gray-500">Already have account?</p>
            <Link href="/auth/login">Login</Link>
          </CardFooter>
        </CardContent>
      </Card>
    </div>
  );
}
