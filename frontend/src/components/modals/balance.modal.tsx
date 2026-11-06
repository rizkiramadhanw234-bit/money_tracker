"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useAddBalance } from "@/hooks/user.hook";
import { FaPencil } from "react-icons/fa6";

interface Props {
  balance: number;
}
export default function BalanceModal({ balance }: Props) {
  const [open, isOpen] = useState(false);
  const [newBalance, setNewBalance] = useState(balance);

  const { mutateAsync: addBalance, isPending } = useAddBalance();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await addBalance(newBalance);
    isOpen(false);
  };
  return (
    <>
      <Dialog open={open} onOpenChange={isOpen}>
        <DialogTrigger
          render={
            <Button variant="outline">
              <FaPencil />
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Add Balance</DialogTitle>
              <DialogDescription>
                Make changes to your balance here. Click save when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup className="pb-4 pt-2">
              <Field>
                <Label htmlFor="balance">Balance</Label>
                <Input
                  id="balance"
                  name="balance"
                  type="number"
                  min={0}
                  placeholder="0"
                  onChange={(e) => setNewBalance(Number(e.target.value))}
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button type="submit">
                {isPending ? "Loading..." : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
