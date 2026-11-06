"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
import { useState } from "react";
import { useResetBalance } from "@/hooks/user.hook";
import { AxiosError } from "axios";

export default function ResetBalance() {
  const [open, isOpen] = useState(false);
  const [balance, setBalance] = useState(0);

  const { mutateAsync: reset, isPending } = useResetBalance();
  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async () => {
    try {
      await reset(balance);
      setBalance(0);
      isOpen(false);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setFieldError(err.response?.data.message ?? "Something went wrong");
    }
  };
  return (
    <>
      <AlertDialog open={open} onOpenChange={isOpen}>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Reset
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            {fieldError && <p className="text-sm text-red-500">{fieldError}</p>}
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit}>
              {isPending ? "Loading..." : "Continue"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
