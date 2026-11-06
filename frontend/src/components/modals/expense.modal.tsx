"use client";

import { ExpenseType, ExpenseReq, UpdateExpense } from "@/types/expense.type";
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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { useFindMonths } from "@/hooks/month.hook";
import { useFindYears } from "@/hooks/year.hook";
import { useCreateExpense } from "@/hooks/expense.hook";
import { useUpdateExpense } from "@/hooks/expense.hook";
import { useState, useEffect } from "react";
import { AxiosError } from "axios";

interface Props {
  data: ExpenseType | null;
}
export default function ExpenseModal({ data }: Props) {
  const { data: months } = useFindMonths();
  const { data: years } = useFindYears();

  const [open, isOpen] = useState(false);
  const [form, setForm] = useState<ExpenseReq>({
    date: "",
    expenseName: "",
    amount: 0,
    description: "",
    monthId: "",
    yearId: "",
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      date: data?.date ?? "",
      expenseName: data?.expenseName ?? "",
      amount: data?.amount ?? 0,
      description: data?.description ?? "",
      monthId: data?.monthId ?? "",
      yearId: data?.yearId ?? "",
    }));
  }, []);

  const { mutateAsync: create, isPending: isCreatePending } =
    useCreateExpense();
  const { mutateAsync: update, isPending: isUpdatePending } = useUpdateExpense(
    data?.id ?? "",
  );

  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setFieldError("");
      if (data !== null) {
        await update(form as UpdateExpense);
      } else {
        await create(form as ExpenseReq);
      }
      isOpen(false);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setFieldError(err.response?.data.message ?? "Something went wrong");
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={isOpen}>
        <DialogTrigger
          render={
            <Button variant="outline">{data ? "Edit" : "Add Expense"}</Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              {fieldError && (
                <p className="text-red-500 text-sm">{fieldError}</p>
              )}
              <DialogTitle>{data ? "Edit" : "Add Expense"}</DialogTitle>
              <DialogDescription>
                Make changes to your expenditure here. Click save when
                you&apos;re done.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup className="pb-4 pt-2">
              <Field>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  required
                  defaultValue={
                    data?.date
                      ? typeof data.date === "string"
                        ? data.date.slice(0, 10)
                        : data.date.toISOString().slice(0, 10)
                      : ""
                  }
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, date: e.target.value }))
                  }
                />
              </Field>

              <Field>
                <Label htmlFor="expenseName">Expenditure</Label>
                <Input
                  id="expenseName"
                  name="expenseName"
                  placeholder="Buy a coffee"
                  required
                  defaultValue={data?.expenseName}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      expenseName: e.target.value,
                    }))
                  }
                />
              </Field>

              <Field>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  placeholder="Monthly bills"
                  required
                  defaultValue={data?.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                />
              </Field>

              <Field>
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  min={0}
                  required
                  placeholder="0"
                  defaultValue={data?.amount}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      amount: Number(e.target.value),
                    }))
                  }
                />
              </Field>

              <Field>
                <Label htmlFor="month">Month</Label>
                <NativeSelect
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      monthId: e.target.value,
                    }))
                  }
                >
                  <NativeSelectOption value="">Select</NativeSelectOption>
                  {months?.map((data) => (
                    <NativeSelectOption key={data.id} value={data.id}>
                      {data.month.slice(0, 1).toUpperCase() +
                        data.month.slice(1)}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>

              <Field>
                <Label htmlFor="year">Year</Label>
                <NativeSelect
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      yearId: e.target.value,
                    }))
                  }
                >
                  <NativeSelectOption value="">Select</NativeSelectOption>
                  {years?.map((data) => (
                    <NativeSelectOption key={data.id} value={data.id}>
                      {data.year}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button type="submit">
                {isCreatePending || isUpdatePending
                  ? "Loading..."
                  : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
